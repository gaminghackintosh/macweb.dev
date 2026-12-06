<script lang="ts">
  const dateFormatter = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
  const timeFormatter = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });

  let time = $state(new Date());

  $effect(() => {
    const now = new Date();
    const msUntilNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

    let intervalId: ReturnType<typeof setInterval> | undefined;

    const timeoutId = setTimeout(() => {
      time = new Date();
      intervalId = setInterval(() => {
        time = new Date();
      }, 60_000);
    }, msUntilNextMinute);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  });

  const dateString = $derived(dateFormatter.format(time));
  const timeString = $derived(timeFormatter.format(time));
</script>

<span class="menuBar__date">{dateString}</span>
<span class="menuBar__time">{timeString}</span>
