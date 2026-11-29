<script lang="ts">
  interface Props {
    value?: string;
  }

  let { value = $bindable('') }: Props = $props();
</script>

<div class="sidebar-search shrink-0 px-2.5 pb-2">
  <input
    type="text"
    placeholder="Search"
    bind:value
    aria-label="Search settings"
    class="h-[26px] w-full box-border rounded-[5px] pl-[26px] pr-2 text-[12px] outline-none"
  />
</div>
