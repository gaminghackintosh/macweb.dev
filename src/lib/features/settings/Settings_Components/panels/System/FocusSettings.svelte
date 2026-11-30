<script lang="ts">
  import SettingsPanel from '../../SettingsPanel.svelte';
  import SettingsGroup from '../../SettingsGroup.svelte';
  import ToggleSwitch from '../../ToggleSwitch.svelte';
  import PageHeading from '../../PageHeading.svelte';
  import UiIcon from '$lib/components/UiIcon.svelte';
  import type { IconName } from '$lib/icons/uiIcons';

  interface FocusMode {
    id: string;
    name: string;
    icon: IconName;
    color: string;
    enabled: boolean;
  }

  let modes = $state<FocusMode[]>([
    { id: 'dnd', name: 'Do Not Disturb', icon: 'Moon', color: 'purple', enabled: false },
    { id: 'sleep', name: 'Sleep', icon: 'Moon', color: 'blue', enabled: true },
    { id: 'personal', name: 'Personal', icon: 'Sun', color: 'orange', enabled: false },
    { id: 'time', name: 'Time for Yourself', icon: 'Clock', color: 'green', enabled: false }
  ]);
  let shareAcrossDevices = $state(true);
  let focusStatus = $state(true);

  function toggleMode(mode: FocusMode) {
    modes = modes.map((item) =>
      item.id === mode.id ? { ...item, enabled: !item.enabled } : item
    );
  }
</script>

<SettingsPanel title="Focus" icon="focus">
  <div class="system-settings-page">
    <PageHeading title="Focus" />

    <SettingsGroup class="ms-group">
      {#each modes as mode, index (mode.id)}
        <div class="ms-mode-row">
          <div class="ms-mode-row__left">
            <div class={`ms-mode-row__icon ms-mode-row__icon--${mode.color}`}>
              <UiIcon name={mode.icon} size={15} strokeWidth={2} />
            </div>
            <div class="ms-mode-row__text">
              <span class="ms-mode-row__name">{mode.name}</span>
              <span class="ms-mode-row__state">{mode.enabled ? 'On' : 'Off'}</span>
            </div>
          </div>
          <ToggleSwitch
            checked={mode.enabled}
            aria-label={`${mode.name} focus mode`}
            onChange={() => toggleMode(mode)}
          />
        </div>
        {#if index < modes.length - 1}
          <div class="sg-divider"></div>
        {/if}
      {/each}
    </SettingsGroup>

    <button type="button" class="ms-action-row" onclick={() => {}}>Add a Focus…</button>

    <SettingsGroup class="ms-group">
      <ToggleSwitch
        label="Share Across Devices"
        description="Your Focus modes are shared across your devices, and turning on a Focus mode on this device turns it on on all your devices."
        checked={shareAcrossDevices}
        onChange={() => (shareAcrossDevices = !shareAcrossDevices)}
      />
      <div class="sg-divider"></div>
      <ToggleSwitch
        label="Focus Status"
        description="When you allow an app, it can let your contacts know that your notifications are silenced while a Focus mode is active."
        checked={focusStatus}
        onChange={() => (focusStatus = !focusStatus)}
      />
    </SettingsGroup>
  </div>
</SettingsPanel>
