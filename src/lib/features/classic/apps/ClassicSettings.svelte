<script lang="ts">
  import { classicDesktop } from '../state.svelte';

  const patterns = ['Fine texture', 'Checkerboard', 'Diagonal weave'];
</script>

<div class="classic-app classic-settings">
  <div class="classic-settings__section">
    <h3>Desktop Pattern</h3>
    <div class="classic-settings__swatches">
      {#each patterns as pattern, index (pattern)}
        <button
          type="button"
          class="classic-settings__swatch classic-settings__swatch--{index}"
          class:selected={classicDesktop.pattern === index}
          aria-label={pattern}
          aria-pressed={classicDesktop.pattern === index}
          onclick={() => (classicDesktop.pattern = index)}
        ></button>
      {/each}
    </div>
    <p>{patterns[classicDesktop.pattern]}</p>
  </div>

  <div class="classic-settings__section">
    <h3>Menu Bar</h3>
    <label class="classic-settings__check">
      <input type="checkbox" bind:checked={classicDesktop.use24Hour} />
      Use a 24-hour clock
    </label>
  </div>

  <div class="classic-settings__section classic-settings__about">
    <h3>About This Macintosh</h3>
    <p><strong>System 7</strong> · minimal Svelte build</p>
    <p>Four applications · inline icons · no external assets</p>
  </div>
</div>
