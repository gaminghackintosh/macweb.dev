<script lang="ts">
  interface Props {
    value?: string;
  }

  let { value = $bindable('') }: Props = $props();
</script>

<div class="sidebar-search">
  <input
    type="text"
    placeholder="Search"
    bind:value
    aria-label="Search settings"
  />
</div>
