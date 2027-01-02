<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
  import UiIcon from '$lib/components/icons/UiIcon.svelte';
  import { useWindowContext } from '$lib/context/window';

  const ctx = useWindowContext();

  interface CalendarItem {
    id: string;
    name: string;
    color: string;
    checked: boolean;
  }

  interface CalendarLists {
    icloud: CalendarItem[];
    other: CalendarItem[];
  }

  interface CalendarEvent {
    id: number;
    text: string;
    time: string;
    calendarId: string;
  }

  type CalendarEvents = Record<string, CalendarEvent[]>;
  type ViewMode = 'Day' | 'Week' | 'Month' | 'Year';

  const ICLOUD_CALENDARS: CalendarItem[] = [
    { id: 'home', name: 'Home', color: '#bf5af2', checked: true },
    { id: 'calendar', name: 'Calendar', color: '#ff9f0a', checked: true },
    { id: 'work', name: 'Work', color: '#0a84ff', checked: true }
  ];

  const OTHER_CALENDARS: CalendarItem[] = [
    { id: 'birthdays', name: 'Birthdays', color: '#8e8e93', checked: true },
    { id: 'siri', name: 'Siri Suggestions', color: '#ffd60a', checked: true }
  ];

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const fullDays = [
    'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
  ];
  const HOURS = Array.from({ length: 24 }, (_, i) => i);

  function readStorage<T>(key: string, fallback: T): T {
    if (typeof localStorage === 'undefined') return fallback;
    try {
      const saved = localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key: string, value: unknown) {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  function normalizeEvents(raw: CalendarEvents): CalendarEvents {
    const result: CalendarEvents = {};
    for (const [key, list] of Object.entries(raw ?? {})) {
      result[key] = list.map((event) => ({
        id: event.id,
        text: event.text,
        time: event.time ?? '09:00',
        calendarId: event.calendarId ?? 'calendar'
      }));
    }
    return result;
  }

  const today = new Date();
  let now = $state(new Date());

  let currentDate = $state<Date>(today);
  let selectedDate = $state<Date>(today);
  let view = $state<ViewMode>('Month');
  let searchQuery = $state('');

  let calendars = $state<CalendarLists>(
    readStorage('calendar-lists', { icloud: ICLOUD_CALENDARS, other: OTHER_CALENDARS })
  );
  let events = $state<CalendarEvents>(normalizeEvents(readStorage('calendar-events', {})));

  let showEventInput = $state(false);
  let newEventText = $state('');
  let newEventTime = $state('09:00');
  let newEventCalendar = $state('calendar');
  let eventForDate = $state<Date | null>(null);
  let selectedEvent = $state<{ dateKey: string; event: CalendarEvent } | null>(null);
  let searchFocused = $state(false);

  $effect(() => {
    const timer = setInterval(() => (now = new Date()), 60000);
    return () => clearInterval(timer);
  });

  $effect(() => {
    JSON.stringify(events);
    const timer = setTimeout(() => writeStorage('calendar-events', events), 250);
    return () => clearTimeout(timer);
  });

  $effect(() => {
    JSON.stringify(calendars);
    const timer = setTimeout(() => writeStorage('calendar-lists', calendars), 250);
    return () => clearTimeout(timer);
  });

  const allCalendars = $derived([...calendars.icloud, ...calendars.other]);
  const currentYear = $derived(currentDate.getFullYear());
  const currentMonth = $derived(currentDate.getMonth());

  function dateKey(date: Date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  function sameDay(a: Date | null, b: Date | null) {
    return !!a && !!b && dateKey(a) === dateKey(b);
  }

  function startOfWeek(date: Date) {
    const result = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const shift = (result.getDay() + 6) % 7;
    result.setDate(result.getDate() - shift);
    return result;
  }

  function addDays(date: Date, days: number) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
  }

  const daysInMonth = $derived.by(() => {
    const first = new Date(currentYear, currentMonth, 1);
    const offset = (first.getDay() + 6) % 7;
    const days: { date: Date; current: boolean }[] = [];
    for (let i = offset; i > 0; i--) {
      days.push({ date: new Date(currentYear, currentMonth, 1 - i), current: false });
    }
    const total = new Date(currentYear, currentMonth + 1, 0).getDate();
    for (let day = 1; day <= total; day++) {
      days.push({ date: new Date(currentYear, currentMonth, day), current: true });
    }
    while (days.length % 7 !== 0) {
      days.push({ date: new Date(currentYear, currentMonth + 1, days.length - total - offset + 1), current: false });
    }
    return days;
  });

  const weekDates = $derived.by(() => {
    const start = startOfWeek(currentDate);
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  });

  const timelineDates = $derived(view === 'Day' ? [currentDate] : weekDates);

  const miniDays = $derived.by(() => {
    const first = new Date(currentYear, currentMonth, 1);
    const offset = (first.getDay() + 6) % 7;
    const total = new Date(currentYear, currentMonth + 1, 0).getDate();
    const days: (Date | null)[] = Array.from({ length: offset }, () => null);
    for (let day = 1; day <= total; day++) days.push(new Date(currentYear, currentMonth, day));
    while (days.length % 7 !== 0) days.push(null);
    return days;
  });

  const yearMonths = $derived(
    Array.from({ length: 12 }, (_, month) => {
      const first = new Date(currentYear, month, 1);
      const offset = (first.getDay() + 6) % 7;
      const total = new Date(currentYear, month + 1, 0).getDate();
      const days: (number | null)[] = Array.from({ length: offset }, () => null);
      for (let day = 1; day <= total; day++) days.push(day);
      return { month, days };
    })
  );

  const title = $derived.by(() => {
    if (view === 'Year') return String(currentYear);
    if (view === 'Day') {
      return `${fullDays[(currentDate.getDay() + 6) % 7]}, ${monthNames[currentDate.getMonth()]} ${currentDate.getDate()}, ${currentDate.getFullYear()}`;
    }
    if (view === 'Week') {
      const start = weekDates[0];
      const end = weekDates[6];
      const startLabel = `${monthNames[start.getMonth()].slice(0, 3)} ${start.getDate()}`;
      const endLabel =
        start.getMonth() === end.getMonth()
          ? String(end.getDate())
          : `${monthNames[end.getMonth()].slice(0, 3)} ${end.getDate()}`;
      return `${startLabel} – ${endLabel}, ${end.getFullYear()}`;
    }
    return `${monthNames[currentMonth]} ${currentYear}`;
  });

  const searchResults = $derived.by(() => {
    const term = searchQuery.trim().toLowerCase();
    if (!term) return [];
    const found: { key: string; date: Date; event: CalendarEvent }[] = [];
    for (const [key, list] of Object.entries(events)) {
      const [y, m, d] = key.split('-').map(Number);
      const date = new Date(y, m - 1, d);
      for (const event of list) {
        if (event.text.toLowerCase().includes(term)) found.push({ key, date, event });
      }
    }
    return found.sort((a, b) => a.date.getTime() - b.date.getTime()).slice(0, 8);
  });

  function eventsOn(date: Date | null) {
    if (!date) return [];
    return [...(events[dateKey(date)] ?? [])].sort((a, b) => a.time.localeCompare(b.time));
  }

  function colorOf(id: string) {
    return allCalendars.find((cal) => cal.id === id)?.color ?? '#0a84ff';
  }

  function navigate(direction: number) {
    if (view === 'Day') currentDate = addDays(currentDate, direction);
    else if (view === 'Week') currentDate = addDays(currentDate, direction * 7);
    else if (view === 'Year') currentDate = new Date(currentYear + direction, currentMonth, 1);
    else currentDate = new Date(currentYear, currentMonth + direction, 1);
  }

  function goToToday() {
    currentDate = new Date(today);
    selectedDate = new Date(today);
    showEventInput = false;
    selectedEvent = null;
  }

  function chooseDate(date: Date) {
    selectedDate = date;
    currentDate = date;
    selectedEvent = null;
  }

  function openEventEditor(date: Date) {
    chooseDate(date);
    eventForDate = date;
    newEventText = '';
    newEventTime = '09:00';
    newEventCalendar = calendars.icloud.some((cal) => cal.id === 'calendar') ? 'calendar' : allCalendars[0]?.id ?? 'home';
    selectedEvent = null;
    showEventInput = true;
  }

  function addEvent() {
    if (!newEventText.trim() || !eventForDate) return;
    const key = dateKey(eventForDate);
    const event: CalendarEvent = {
      id: Date.now(),
      text: newEventText.trim(),
      time: newEventTime,
      calendarId: newEventCalendar
    };
    events = { ...events, [key]: [...(events[key] ?? []), event] };
    newEventText = '';
    showEventInput = false;
  }

  function deleteEvent() {
    if (!selectedEvent) return;
    const { dateKey: key, event } = selectedEvent;
    events = { ...events, [key]: (events[key] ?? []).filter((item) => item.id !== event.id) };
    selectedEvent = null;
  }

  function toggleCalendar(id: string) {
    const toggle = (list: CalendarItem[]) =>
      list.map((cal) => (cal.id === id ? { ...cal, checked: !cal.checked } : cal));
    calendars = { icloud: toggle(calendars.icloud), other: toggle(calendars.other) };
  }

  function focusOnMount(node: HTMLInputElement) {
    node.focus();
  }

  function onTitleBarMouseDown(event: MouseEvent) {
    const target = event.target;
    if (target instanceof Element && target.closest('button, input, .cal-view-switcher, .cal-search')) return;
    ctx.onTitleMouseDown(event);
  }

  function hourOf(event: CalendarEvent) {
    return Number(event.time.split(':')[0]) || 9;
  }

  const nowTop = $derived(((now.getHours() * 60 + now.getMinutes()) / 1440) * 100);
</script>

<div class="calendar">
  <!-- ── Toolbar ── -->
  <div
    class="calendar-titlebar"
    role="toolbar"
    aria-label="Calendar window toolbar"
    tabindex="-1"
    onmousedown={onTitleBarMouseDown}
  >
    <div class="calendar-traffic-lights finder-traffic-lights">
      <button class="finder-traffic-light finder-traffic-light--close" aria-label={t('Close')} onclick={ctx.onClose}></button>
      <button class="finder-traffic-light finder-traffic-light--minimize" aria-label={t('Minimize')} onclick={ctx.onMinimize}></button>
      <button class="finder-traffic-light finder-traffic-light--maximize" aria-label={t('Maximize')} onclick={ctx.onZoom}></button>
    </div>

    <div class="cal-toolbar-center">
      <button class="cal-tool-btn" aria-label={t('New Event')} title={t('New Event')} onclick={() => openEventEditor(selectedDate)}>
        <UiIcon name="Plus" size={16} />
      </button>
      <div class="cal-view-switcher" role="tablist" aria-label={t('Calendar view')}>
        {#each [t('Day'), t('Week'), t('Month'), t('Year')] as mode (mode)}
          <button
            class="cal-view-btn"
            class:active={view === mode}
            role="tab"
            aria-selected={view === mode}
            onclick={() => {
              view = mode as ViewMode;
              selectedEvent = null;
              showEventInput = false;
            }}
          >
            {mode}
          </button>
        {/each}
      </div>
    </div>

    <div class="cal-search">
      <UiIcon name="Search" size={13} />
      <input
        type="text"
        placeholder={t('Search')}
        aria-label={t('Search events')}
        bind:value={searchQuery}
        onfocus={() => (searchFocused = true)}
        onblur={() => setTimeout(() => (searchFocused = false), 120)}
      />
      {#if searchQuery}
        <button class="cal-search-clear" aria-label={t('Clear search')} onclick={() => (searchQuery = '')}>
          <UiIcon name="X" size={11} />
        </button>
      {/if}

      {#if searchFocused && searchQuery.trim()}
        <div class="cal-search-results">
          <div class="cal-search-results-title">Events</div>
          {#if searchResults.length}
            {#each searchResults as result (result.key + result.event.id)}
              <button
                class="cal-search-result"
                onclick={() => {
                  chooseDate(result.date);
                  view = 'Month';
                  searchQuery = '';
                  searchFocused = false;
                }}
              >
                <span class="cal-result-dot" style={`background:${colorOf(result.event.calendarId)}`}></span>
                <span class="cal-result-text">
                  <strong>{result.event.text}</strong>
                  <small>{monthNames[result.date.getMonth()]} {result.date.getDate()}{result.event.time ? ` · ${result.event.time}` : ''}</small>
                </span>
              </button>
            {/each}
          {:else}
            <p class="cal-search-empty">No events found</p>
          {/if}
        </div>
      {/if}
    </div>
  </div>

  <!-- ── Body ── -->
  <div class="calendar-body">
    <aside class="calendar-sidebar">
      <div class="cal-mini">
        <div class="cal-mini-head">
          <button class="cal-mini-nav" aria-label={t('Previous month')} onclick={() => navigate(-1)}>
            <UiIcon name="ChevronLeft" size={13} />
          </button>
          <span class="cal-mini-title">{monthNames[currentMonth]} {currentYear}</span>
          <button class="cal-mini-nav" aria-label={t('Next month')} onclick={() => navigate(1)}>
            <UiIcon name="ChevronRight" size={13} />
          </button>
        </div>
        <div class="cal-mini-grid">
          {#each weekDays as day (day)}
            <span class="cal-mini-weekday">{day.charAt(0)}</span>
          {/each}
          {#each miniDays as date, index (index)}
            {#if date}
              <button
                class="cal-mini-day"
                class:today={sameDay(date, today)}
                class:selected={sameDay(date, selectedDate)}
                class:outside={date.getMonth() !== currentMonth}
                onclick={() => chooseDate(date)}
                title={date.toDateString()}
              >
                {date.getDate()}
                {#if eventsOn(date).length}<span class="cal-mini-dot"></span>{/if}
              </button>
            {:else}
              <span class="cal-mini-day is-empty"></span>
            {/if}
          {/each}
        </div>
      </div>

      <div class="cal-section">
        <div class="cal-section-title">iCloud</div>
        {#each calendars.icloud as cal (cal.id)}
          <button class="cal-cal-item" class:disabled={!cal.checked} onclick={() => toggleCalendar(cal.id)}>
            <span class="cal-check" class:checked={cal.checked} style={cal.checked ? `background:${cal.color}` : ''}>
              {#if cal.checked}<UiIcon name="Check" size={10} strokeWidth={3} />{/if}
            </span>
            <span class="cal-cal-name">{cal.name}</span>
          </button>
        {/each}
      </div>

      <div class="cal-section">
        <div class="cal-section-title">Other</div>
        {#each calendars.other as cal (cal.id)}
          <button class="cal-cal-item" class:disabled={!cal.checked} onclick={() => toggleCalendar(cal.id)}>
            <span class="cal-check" class:checked={cal.checked} style={cal.checked ? `background:${cal.color}` : ''}>
              {#if cal.checked}<UiIcon name="Check" size={10} strokeWidth={3} />{/if}
            </span>
            <span class="cal-cal-name">{cal.name}</span>
          </button>
        {/each}
      </div>
    </aside>

    <main class="calendar-main">
      <header class="cal-main-header">
        <h1 class="cal-main-title">{title}</h1>
        <div class="cal-main-nav">
          <button class="cal-nav-btn" aria-label={t('Previous')} onclick={() => navigate(-1)}><UiIcon name="ChevronLeft" size={16} /></button>
          <button class="cal-today-btn" onclick={goToToday}>{t("Today")}</button>
          <button class="cal-nav-btn" aria-label={t('Next')} onclick={() => navigate(1)}><UiIcon name="ChevronRight" size={16} /></button>
        </div>
      </header>

      {#if view === 'Month'}
        <div class="cal-weekdays">
          {#each weekDays as day (day)}
            <span>{day}</span>
          {/each}
        </div>
        <div class="cal-month-grid">
          {#each daysInMonth as item, index (index)}
            {@const dayEvents = item.current || eventsOn(item.date).length ? eventsOn(item.date) : []}
            <div
              class="cal-day"
              class:outside={!item.current}
              class:today={sameDay(item.date, today)}
              class:selected={sameDay(item.date, selectedDate)}
              role="button"
              tabindex="0"
              onclick={() => openEventEditor(item.date)}
              onkeydown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openEventEditor(item.date);
                }
              }}
            >
              <span class="cal-day-num">{item.date.getDate()}</span>
              {#if dayEvents.length}
                <div class="cal-day-events">
                  {#each dayEvents.slice(0, 3) as event (event.id)}
                    <button
                      class="cal-event-pill"
                      style={`--event-color:${colorOf(event.calendarId)}`}
                      onclick={(e) => {
                        e.stopPropagation();
                        selectedEvent = { dateKey: dateKey(item.date), event };
                        showEventInput = false;
                      }}
                    >
                      <span class="cal-event-dot"></span>
                      <span class="cal-event-time">{event.time}</span>
                      <span class="cal-event-label">{event.text}</span>
                    </button>
                  {/each}
                  {#if dayEvents.length > 3}
                    <span class="cal-day-more">{dayEvents.length - 3} more</span>
                  {/if}
                </div>
              {/if}
            </div>
          {/each}
        </div>
      {:else if view === 'Week' || view === 'Day'}
        <div class="cal-time-view" class:cal-time-view--day={view === 'Day'}>
          <div class="cal-time-head">
            <div class="cal-time-gutter"></div>
            {#each timelineDates as date (dateKey(date))}
              <div class="cal-time-col-head" class:today={sameDay(date, today)}>
                <span>{weekDays[(date.getDay() + 6) % 7]}</span>
                <strong>{date.getDate()}</strong>
              </div>
            {/each}
          </div>
          <div class="cal-all-day">
            <div class="cal-time-gutter">all-day</div>
            {#each timelineDates as date (dateKey(date))}
              <div class="cal-all-day-cell">
                {#each eventsOn(date) as event (event.id)}
                  <button
                    class="cal-event-pill"
                    style={`--event-color:${colorOf(event.calendarId)}`}
                    onclick={() => (selectedEvent = { dateKey: dateKey(date), event })}
                  >
                    <span class="cal-event-dot"></span><span class="cal-event-label">{event.text}</span>
                  </button>
                {/each}
              </div>
            {/each}
          </div>
          <div class="cal-time-scroll">
            <div class="cal-hour-labels">
              {#each HOURS as hour (hour)}
                <span>{String(hour).padStart(2, '0')}:00</span>
              {/each}
            </div>
            <div class="cal-time-columns">
              {#each timelineDates as date (dateKey(date))}
                <div class="cal-time-column" class:today={sameDay(date, today)} onclick={() => openEventEditor(date)} role="button" tabindex="0" onkeydown={(e) => e.key === 'Enter' && openEventEditor(date)}>
                  {#each HOURS as hour (hour)}
                    <div class="cal-hour-cell"></div>
                  {/each}
                  {#each eventsOn(date) as event (event.id)}
                    <button
                      class="cal-timed-event"
                      class:all-day-event={!event.time}
                      style={`--event-color:${colorOf(event.calendarId)};top:${(hourOf(event) / 24) * 100}%`}
                      onclick={(e) => {
                        e.stopPropagation();
                        selectedEvent = { dateKey: dateKey(date), event };
                      }}
                    >
                      <span>{event.time} {event.text}</span>
                    </button>
                  {/each}
                  {#if sameDay(date, today)}
                    <div class="cal-now-line" style={`top:${nowTop}%`}><span></span></div>
                  {/if}
                </div>
              {/each}
            </div>
          </div>
        </div>
      {:else}
        <div class="cal-year-grid">
          {#each yearMonths as item (item.month)}
            <button
              class="cal-year-month"
              class:current={item.month === today.getMonth() && currentYear === today.getFullYear()}
              onclick={() => {
                currentDate = new Date(currentYear, item.month, 1);
                view = 'Month';
              }}
            >
              <strong>{monthNames[item.month]}</strong>
              <span class="cal-year-weekdays">
                {#each weekDays as day (day)}<i>{day.charAt(0)}</i>{/each}
              </span>
              <span class="cal-year-days">
                {#each item.days as day, index (index)}
                  {#if day}
                    <i
                      class:current={sameDay(new Date(currentYear, item.month, day), today)}
                      class:has-event={eventsOn(new Date(currentYear, item.month, day)).length > 0}
                    >{day}</i>
                  {:else}
                    <i></i>
                  {/if}
                {/each}
              </span>
            </button>
          {/each}
        </div>
      {/if}

      {#if showEventInput && eventForDate}
        <div class="cal-event-editor">
          <div class="cal-editor-head">
            <span>{fullDays[(eventForDate.getDay() + 6) % 7]}, {monthNames[eventForDate.getMonth()]} {eventForDate.getDate()}</span>
            <button aria-label={t('Close')} onclick={() => (showEventInput = false)}><UiIcon name="X" size={14} /></button>
          </div>
          <input
            class="cal-editor-input"
            placeholder={t('Title')}
            bind:value={newEventText}
            onkeydown={(e) => e.key === 'Enter' && addEvent()}
            use:focusOnMount
          />
          <div class="cal-editor-row">
            <label>
              <span>{t("Time")}</span>
              <input type="time" bind:value={newEventTime} />
            </label>
            <label>
              <span>{t("Calendar")}</span>
              <select bind:value={newEventCalendar}>
                {#each allCalendars as cal (cal.id)}
                  <option value={cal.id}>{cal.name}</option>
                {/each}
              </select>
            </label>
          </div>
          <div class="cal-editor-actions">
            <button class="cal-editor-cancel" onclick={() => (showEventInput = false)}>{t("Cancel")}</button>
            <button class="cal-editor-add" onclick={addEvent}>{t('Add Event')}</button>
          </div>
        </div>
      {/if}

      {#if selectedEvent}
        <div class="cal-event-detail">
          <span class="cal-detail-dot" style={`background:${colorOf(selectedEvent.event.calendarId)}`}></span>
          <div class="cal-detail-copy">
            <strong>{selectedEvent.event.text}</strong>
            <small>{selectedEvent.event.time || 'all-day'}</small>
          </div>
          <button class="cal-detail-delete" aria-label={t('Delete event')} title={t('Delete event')} onclick={deleteEvent}>
            <UiIcon name="Trash2" size={14} />
          </button>
          <button class="cal-detail-close" aria-label={t('Close')} onclick={() => (selectedEvent = null)}>
            <UiIcon name="X" size={14} />
          </button>
        </div>
      {/if}
    </main>
  </div>
</div>
