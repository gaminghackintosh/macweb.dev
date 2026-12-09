<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';
  import UiIcon from '$lib/components/icons/UiIcon.svelte';
  import accessibilityIcon from '$lib/assets/icons/Settings_menuSections/General_2/Accessibility.png';
</script>

{#snippet voiceoverIcon()}<span style="color:#2c2c2e">
    <UiIcon name="Volume2" size={18} strokeWidth={2} />
  </span>{/snippet}
{#snippet zoomIcon()}<span style="color:#0a84ff">
    <UiIcon name="Search" size={18} strokeWidth={2} />
  </span>{/snippet}
{#snippet hoverIcon()}<span style="color:#0a84ff">
    <UiIcon name="Monitor" size={18} strokeWidth={2} />
  </span>{/snippet}
{#snippet displayIcon()}<span style="color:#0a84ff">
    <UiIcon name="Sun" size={18} strokeWidth={2} />
  </span>{/snippet}
{#snippet motionIcon()}<span style="color:#30d158">
    <UiIcon name="Activity" size={18} strokeWidth={2} />
  </span>{/snippet}
{#snippet speechIcon()}<span style="color:#8e8e93">
    <UiIcon name="MicVocal" size={18} strokeWidth={2} />
  </span>{/snippet}
{#snippet audioIcon()}<span style="color:#ff375f">
    <UiIcon name="Headphones" size={18} strokeWidth={2} />
  </span>{/snippet}
{#snippet captionsIcon()}<span style="color:#8e8e93">
    <UiIcon name="List" size={18} strokeWidth={2} />
  </span>{/snippet}

<SettingsPanel
  title="Accessibility"
  class="accessibility-settings-page"
  iconSrc={accessibilityIcon}
  description="Personalize Mac in ways that work best for you with accessibility features for vision, hearing, motor, speech, and cognition. Learn more..."
>
  <SettingsGroup label="Vision" class="ms-group bare-icons">
    <SettingsRow
      label="VoiceOver"
      chevron
      icon={voiceoverIcon}
      iconBg="transparent"
      onClick={() => {}}
    />
    <div class="sg-divider"></div>
    <SettingsRow label="Zoom" chevron icon={zoomIcon} iconBg="transparent" onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow
      label="Hover Text"
      chevron
      icon={hoverIcon}
      iconBg="transparent"
      onClick={() => {}}
    />
    <div class="sg-divider"></div>
    <SettingsRow
      label="Display"
      chevron
      icon={displayIcon}
      iconBg="transparent"
      onClick={() => {}}
    />
    <div class="sg-divider"></div>
    <SettingsRow label="Motion" chevron icon={motionIcon} iconBg="transparent" onClick={() => {}} />
    <div class="sg-divider"></div>
    <div class="sg-section-label">Read &amp; Speak</div>
    <div class="sg-divider"></div>
    <SettingsRow
      label="Audio Descriptions"
      chevron
      icon={speechIcon}
      iconBg="transparent"
      onClick={() => {}}
    />
  </SettingsGroup>

  <SettingsGroup label="Hearing" class="ms-group bare-icons">
    <SettingsRow label="Audio" chevron icon={audioIcon} iconBg="transparent" onClick={() => {}} />
    <div class="sg-divider"></div>
    <SettingsRow
      label="Captions"
      chevron
      icon={captionsIcon}
      iconBg="transparent"
      onClick={() => {}}
    />
  </SettingsGroup>
</SettingsPanel>
