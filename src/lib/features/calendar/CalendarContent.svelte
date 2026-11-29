<script lang="ts">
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
    createdAt: string;
    allDay: boolean;
  }

  type CalendarEvents = Record<string, CalendarEvent[]>;

  const ICLOUD_CALENDARS: CalendarItem[] = [
    { id: 'home', name: 'Home', color: '#a855f7', checked: true },
    { id: 'calendar', name: 'Calendar', color: '#f97316', checked: true },
    { id: 'work', name: 'Work', color: '#a855f7', checked: true }
  ];

  const OTHER_CALENDARS: CalendarItem[] = [
    { id: 'birthdays', name: 'Birthdays', color: '#6b7280', checked: true },
    { id: 'siri', name: 'Siri Suggestions', color: '#eab308', checked: true }
  ];

  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
  ];
  const dayNamesShort = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const dayNamesFull = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday'
  ];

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
    localStorage.setItem(key, JSON.stringify(value));
  }

  const today = new Date();

  let currentDate = $state<Date>(today);
  let selectedDate = $state<Date>(today);
  let view = $state('Month');
  let searchQuery = $state('');

  let calendars = $state<CalendarLists>(
    readStorage('calendar-lists', {
      icloud: ICLOUD_CALENDARS,
      other: OTHER_CALENDARS
    })
  );
  let events = $state<CalendarEvents>(readStorage('calendar-events', {}));

  let showEventInput = $state(false);
  let newEventText = $state('');
  let eventForDate = $state<Date | null>(null);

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

  const currentYear = $derived(currentDate.getFullYear());
  const currentMonth = $derived(currentDate.getMonth());

  const daysInMonth = $derived.by(() => {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const days: { date: Date; isCurrentMonth: boolean }[] = [];

    let startDay = firstDay.getDay() - 1;
    if (startDay < 0) startDay = 6;

    const prevMonthLastDay = new Date(currentYear, currentMonth, 0).getDate();
    for (let i = startDay - 1; i >= 0; i--) {
      days.push({
        date: new Date(currentYear, currentMonth - 1, prevMonthLastDay - i),
        isCurrentMonth: false
      });
    }

    for (let day = 1; day <= lastDay.getDate(); day++) {
      days.push({
        date: new Date(currentYear, currentMonth, day),
        isCurrentMonth: true
      });
    }

    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push({
        date: new Date(currentYear, currentMonth + 1, i),
        isCurrentMonth: false
      });
    }

    return days;
  });

  const miniCalendarDays = $derived.by(() => {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const days: (Date | null)[] = [];

    let startDay = firstDay.getDay() - 1;
    if (startDay < 0) startDay = 6;

    for (let i = 0; i < startDay; i++) {
      days.push(null);
    }

    for (let day = 1; day <= lastDay.getDate(); day++) {
      days.push(new Date(currentYear, currentMonth, day));
    }

    return days;
  });

  function formatDateKey(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  function formatMonthYear(date: Date): string {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }

  function isToday(date: Date | null): boolean {
    if (!date) return false;
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  }

  function isSelected(date: Date | null): boolean {
    if (!date) return false;
    return (
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
    );
  }

  function getEventsForDate(date: Date | null): CalendarEvent[] {
    if (!date) return [];
    return events[formatDateKey(date)] || [];
  }

  function getEventCount(date: Date | null): number {
    if (!date) return 0;
    return (events[formatDateKey(date)] || []).length;
  }

  function prevMonth() {
    currentDate = new Date(currentYear, currentMonth - 1, 1);
  }

  function nextMonth() {
    currentDate = new Date(currentYear, currentMonth + 1, 1);
  }

  function goToToday() {
    currentDate = new Date(today);
    selectedDate = new Date(today);
  }

  function toggleCalendar(calendarId: string) {
    const toggle = (list: CalendarItem[]) =>
      list.map((cal) => (cal.id === calendarId ? { ...cal, checked: !cal.checked } : cal));

    calendars = {
      icloud: toggle(calendars.icloud),
      other: toggle(calendars.other)
    };
  }

  function handleDateClick(date: Date) {
    selectedDate = date;
    eventForDate = date;
    showEventInput = true;
    newEventText = '';
  }

  function addEvent() {
    if (!newEventText.trim() || !eventForDate) return;
    const key = formatDateKey(eventForDate);
    const newEvent: CalendarEvent = {
      id: Date.now(),
      text: newEventText.trim(),
      createdAt: new Date().toISOString(),
      allDay: true
    };
    events = {
      ...events,
      [key]: [...(events[key] || []), newEvent]
    };
    newEventText = '';
    showEventInput = false;
  }

  function focusOnMount(node: HTMLInputElement) {
    node.focus();
  }

  function onTitleBarMouseDown(event: MouseEvent) {
    const target = event.target;
    if (target instanceof Element && target.closest('.calendar-traffic-light')) return;
    ctx.onTitleMouseDown(event);
  }
</script>

<div class="calendar">
  <!-- ── Title Bar ── -->
  <div
    class="calendar-titlebar"
    role="toolbar"
    aria-label="Calendar window toolbar"
    tabindex="-1"
    onmousedown={onTitleBarMouseDown}
  >
    <div class="calendar-traffic-lights">
      <button
        class="calendar-traffic-light calendar-traffic-light--close"
        aria-label="Close"
        onclick={ctx.onClose}
      ></button>
      <button
        class="calendar-traffic-light calendar-traffic-light--minimize"
        aria-label="Minimize"
        onclick={ctx.onMinimize}
      ></button>
      <button
        class="calendar-traffic-light calendar-traffic-light--zoom"
        aria-label="Zoom"
        onclick={ctx.onZoom}
      ></button>
    </div>
    <div class="calendar-toolbar">
      <button class="calendar-toolbar-btn" onclick={goToToday}>Today</button>
      <div class="calendar-view-switcher">
        {#each ['Day', 'Week', 'Month', 'Year'] as v (v)}
          <button class="calendar-view-btn {view === v ? 'active' : ''}" onclick={() => (view = v)}>
            {v}
          </button>
        {/each}
      </div>
      <div class="calendar-search">
        <svg class="calendar-search-icon" viewBox="0 0 16 16" fill="currentColor">
          <path
            d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"
          />
        </svg>
        <input
          type="text"
          class="calendar-search-input"
          placeholder="Search"
          value={searchQuery}
          oninput={(e) => (searchQuery = e.currentTarget.value)}
        />
      </div>
    </div>
  </div>

  <!-- ── Main Content ── -->
  <div class="calendar-body">
    <div class="calendar-sidebar">
      <button
        class="calendar-create-btn"
        aria-label="Create event"
        onclick={() => {
          eventForDate = selectedDate;
          showEventInput = true;
        }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path
            d="M8 0a1 1 0 0 1 1 1v6h6a1 1 0 0 1 0 2H9v6a1 1 0 0 1-2 0V9H1a1 1 0 0 1 0-2h6V1a1 1 0 0 1 1-1z"
          />
        </svg>
      </button>

      <div class="calendar-section">
        <span class="calendar-section-title">iCloud</span>
        {#each calendars.icloud as cal (cal.id)}
          <label class="calendar-list-item">
            <input
              type="checkbox"
              checked={cal.checked}
              style="accent-color: {cal.color};"
              onchange={() => toggleCalendar(cal.id)}
            />
            <span class="calendar-list-color" style="background-color: {cal.color};"></span>
            <span class="calendar-list-name">{cal.name}</span>
          </label>
        {/each}
      </div>

      <div class="calendar-section">
        <span class="calendar-section-title">Other</span>
        {#each calendars.other as cal (cal.id)}
          <label class="calendar-list-item">
            <input
              type="checkbox"
              checked={cal.checked}
              style="accent-color: {cal.color};"
              onchange={() => toggleCalendar(cal.id)}
            />
            <span class="calendar-list-color" style="background-color: {cal.color};"></span>
            <span class="calendar-list-name">{cal.name}</span>
          </label>
        {/each}
      </div>

      <div class="calendar-mini-wrapper">
        <div class="calendar-mini-header">
          <button class="calendar-mini-nav" aria-label="Previous month" onclick={prevMonth}>
            ‹
          </button>
          <span class="calendar-mini-title">{monthNames[currentMonth]} {currentYear}</span>
          <button class="calendar-mini-nav" aria-label="Next month" onclick={nextMonth}>›</button>
        </div>
        <div class="calendar-mini-grid">
          {#each dayNamesShort as day (day)}
            <div class="calendar-mini-day-name">{day}</div>
          {/each}
          {#each miniCalendarDays as date, index (index)}
            {@const hasEvents = !!date && getEventCount(date) > 0}
            <div
              class="calendar-mini-day {!date ? 'empty' : ''} {isToday(date)
                ? 'today'
                : ''} {isSelected(date) ? 'selected' : ''}"
              role="button"
              tabindex={date ? 0 : -1}
              onclick={() => date && handleDateClick(date)}
              onkeydown={(e) => {
                if (date && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  handleDateClick(date);
                }
              }}
            >
              <span class="calendar-mini-day-num">{date?.getDate()}</span>
              {#if hasEvents}
                <span class="calendar-mini-dot"></span>
              {/if}
            </div>
          {/each}
        </div>
      </div>
    </div>

    <div class="calendar-main">
      <div class="calendar-main-header">
        <h1 class="calendar-main-title">{formatMonthYear(currentDate)}</h1>
        <div class="calendar-main-nav">
          <button class="calendar-nav-btn" aria-label="Previous month" onclick={prevMonth}>
            ‹
          </button>
          <button class="calendar-today-btn" onclick={goToToday}>Today</button>
          <button class="calendar-nav-btn" aria-label="Next month" onclick={nextMonth}>›</button>
        </div>
      </div>

      <div class="calendar-weekdays">
        {#each dayNamesFull as day, index (day)}
          <div class="calendar-weekday">
            <span class="calendar-weekday-name">{dayNamesShort[index]}</span>
            <span class="calendar-weekday-full">{day}</span>
          </div>
        {/each}
      </div>

      <div class="calendar-grid">
        {#each daysInMonth as item, index (index)}
          {@const date = item.date}
          {@const eventCount = getEventCount(date)}
          <div
            class="calendar-day {!item.isCurrentMonth ? 'other-month' : ''} {isToday(date)
              ? 'today'
              : ''} {isSelected(date) ? 'selected' : ''}"
            role="button"
            tabindex="0"
            onclick={() => handleDateClick(date)}
            onkeydown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleDateClick(date);
              }
            }}
          >
            <span class="calendar-day-num">{date.getDate()}</span>
            {#if eventCount > 0}
              <div class="calendar-day-events">
                {#each getEventsForDate(date).slice(0, 3) as evt (evt.id)}
                  <div class="calendar-day-event">
                    <span class="calendar-event-indicator"></span>
                    <span class="calendar-event-title">{evt.text}</span>
                  </div>
                {/each}
                {#if eventCount > 3}
                  <div class="calendar-day-more">+{eventCount - 3} more</div>
                {/if}
              </div>
            {/if}
          </div>
        {/each}
      </div>

      {#if showEventInput && eventForDate}
        <div class="calendar-event-popup">
          <div class="calendar-event-popup-header">
            <span class="calendar-popup-title">
              {formatMonthYear(eventForDate)}
              {eventForDate.getDate()}
            </span>
            <button
              class="calendar-popup-close"
              aria-label="Close"
              onclick={() => (showEventInput = false)}
            >
              ×
            </button>
          </div>
          <input
            type="text"
            class="calendar-popup-input"
            placeholder="Add event..."
            value={newEventText}
            oninput={(e) => (newEventText = e.currentTarget.value)}
            onkeydown={(e) => e.key === 'Enter' && addEvent()}
            use:focusOnMount
          />
          <button class="calendar-popup-add" onclick={addEvent}>Add</button>
        </div>
      {/if}
    </div>
  </div>
</div>
