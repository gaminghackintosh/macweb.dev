<script lang="ts">
  let time = $state(new Date());

  $effect(() => {
    // Time until the start of the next minute.
    const now = new Date();
    const msUntilNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

    let intervalId: ReturnType<typeof setInterval> | undefined;

    // First update lands exactly on the minute, then keep it ticking every second.
    const timeoutId = setTimeout(() => {
      time = new Date();
      intervalId = setInterval(() => {
        time = new Date();
      }, 1000);
    }, msUntilNextMinute);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  });

  const dateString = $derived(
    time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  );
  const timeString = $derived(
    time.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  );
</script>

<span class="menuBar__date">{dateString}</span>
<span class="menuBar__time">{timeString}</span>
