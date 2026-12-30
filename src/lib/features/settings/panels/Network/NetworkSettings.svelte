<script lang="ts">
  import { t } from '$lib/i18n/locale.svelte';
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import UiIcon from '$lib/components/icons/UiIcon.svelte';
</script>

<SettingsPanel title="Network" class="network-settings-page">
  <SettingsGroup class="ms-group">
    <div class="net-row">
      <span class="net-row__icon net-row__icon--wifi">
        <UiIcon name="Wifi" size={15} strokeWidth={2.2} />
      </span>
      <span class="net-row__text">
        <span class="net-row__title">{t("Wi-Fi")}</span>
        <span class="net-row__status net-row__status--on"><i></i>Connected</span>
      </span>
      <span class="net-row__chevron"><UiIcon name="ChevronRight" size={16} strokeWidth={2} /></span>
    </div>
  </SettingsGroup>

  <SettingsGroup class="ms-group">
    <div class="net-row">
      <span class="net-row__icon net-row__icon--firewall">
        <UiIcon name="ShieldCheck" size={15} strokeWidth={2.2} />
      </span>
      <span class="net-row__text">
        <span class="net-row__title">Firewall</span>
        <span class="net-row__status">Inactive</span>
      </span>
      <span class="net-row__chevron"><UiIcon name="ChevronRight" size={16} strokeWidth={2} /></span>
    </div>
  </SettingsGroup>

  <SettingsGroup label="Other Services" class="ms-group">
    <div class="net-row">
      <span class="net-row__icon net-row__icon--bridge">
        <UiIcon name="Columns3" size={15} strokeWidth={2.2} />
      </span>
      <span class="net-row__text">
        <span class="net-row__title">Thunderbolt Bridge</span>
        <span class="net-row__status">Not connected</span>
      </span>
      <span class="net-row__chevron"><UiIcon name="ChevronRight" size={16} strokeWidth={2} /></span>
    </div>
  </SettingsGroup>
</SettingsPanel>
