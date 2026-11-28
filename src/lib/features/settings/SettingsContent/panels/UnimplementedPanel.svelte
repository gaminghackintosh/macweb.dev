<script lang="ts">
  import SettingsPanel from '$lib/features/settings/Settings_Components/SettingsPanel.svelte';

  interface Props {
    title: string;
    icon?: string;
  }

  let { title, icon }: Props = $props();
</script>

<SettingsPanel {title} {icon}>
  <div class="unimplemented-placeholder">
    <div class="unimplemented-icon">🚧</div>
    <h3>{title}</h3>
    <p>This section is under development.</p>
  </div>
</SettingsPanel>
