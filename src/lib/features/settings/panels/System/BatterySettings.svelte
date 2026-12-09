<script lang="ts">
  import SettingsPanel from '../../components/SettingsPanel.svelte';
  import SettingsGroup from '../../components/SettingsGroup.svelte';
  import SettingsRow from '../../components/SettingsRow.svelte';

  let range = $state<'24h' | '10d'>('24h');
</script>

<SettingsPanel title="Battery" class="battery-settings-page">
  <SettingsGroup class="ms-group">
    <SettingsRow label="Low Power Mode" value="Never" chevron onClick={() => {}} />
  </SettingsGroup>

  <SettingsGroup class="ms-group">
    <SettingsRow label="Battery Health" value="Normal" chevron onClick={() => {}} />
  </SettingsGroup>

  <div class="bt-chart-card">
    <div class="bt-chart-tabs" role="tablist" aria-label="Battery history range">
      <button
        type="button"
        role="tab"
        aria-selected={range === '24h'}
        class="bt-chart-tab{range === '24h' ? ' is-active' : ''}"
        onclick={() => (range = '24h')}
      >
        Last 24 Hours
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={range === '10d'}
        class="bt-chart-tab{range === '10d' ? ' is-active' : ''}"
        onclick={() => (range = '10d')}
      >
        Last 10 Days
      </button>
    </div>

    <div class="bt-chart-block">
      <div class="bt-chart-meta">
        <div class="bt-chart-meta__copy">
          <span class="bt-chart-meta__title">Fully Charged</span>
          <span class="bt-chart-meta__sub">Today, 7:18 PM</span>
        </div>
        <span class="bt-chart-meta__level">100%</span>
      </div>

      <span class="bt-chart-meta__title bt-chart-plot-title">Battery Level</span>
      <div class="bt-chart-plot">
        <div class="bt-chart-yaxis" aria-hidden="true">
          <span>100%</span>
          <span>50%</span>
          <span>0%</span>
        </div>
        <div class="bt-chart-canvas bt-chart-canvas--main">
          <svg viewBox="0 0 640 168" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="battery-level-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stop-color="#34c759" stop-opacity="0.34" />
                <stop offset="100%" stop-color="#34c759" stop-opacity="0.04" />
              </linearGradient>
            </defs>
            <path
              d="M0 168 L0 152 C40 152 80 140 120 128 C160 116 200 98 240 92 C280 86 320 74 360 64 C400 54 440 44 480 36 C520 28 560 22 600 16 L640 12 L640 168 Z"
              fill="url(#battery-level-fill)"
            />
            <path
              d="M0 152 C40 152 80 140 120 128 C160 116 200 98 240 92 C280 86 320 74 360 64 C400 54 440 44 480 36 C520 28 560 22 600 16 L640 12"
              fill="none"
              stroke="#34c759"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
          <div class="bt-chart-xaxis" aria-hidden="true">
            <span>{range === '24h' ? '12 AM' : 'Sep 11'}</span>
            <span>{range === '24h' ? '6 AM' : 'Sep 13'}</span>
            <span>{range === '24h' ? '12 PM' : 'Sep 15'}</span>
            <span>{range === '24h' ? '6 PM' : 'Sep 17'}</span>
            <span>{range === '24h' ? 'Now' : 'Today'}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="bt-chart-divider"></div>

    <div class="bt-chart-block">
      <span class="bt-chart-meta__title">Screen On Usage</span>
      <div class="bt-chart-plot">
        <div class="bt-chart-yaxis" aria-hidden="true">
          <span>60m</span>
          <span>30m</span>
          <span>0m</span>
        </div>
        <div class="bt-chart-canvas bt-chart-canvas--usage">
          <svg viewBox="0 0 640 96" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M0 96 L0 82 C40 78 80 86 120 74 C160 62 200 68 240 54 C280 40 320 58 360 44 C400 30 440 46 480 34 C520 22 560 36 600 24 L640 18 L640 96 Z"
              fill="rgba(10, 132, 255, 0.18)"
            />
            <path
              d="M0 82 C40 78 80 86 120 74 C160 62 200 68 240 54 C280 40 320 58 360 44 C400 30 440 46 480 34 C520 22 560 36 600 24 L640 18"
              fill="none"
              stroke="#0a84ff"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
          <div class="bt-chart-xaxis" aria-hidden="true">
            <span>{range === '24h' ? '12 AM' : 'Sep 11'}</span>
            <span>{range === '24h' ? '6 AM' : 'Sep 13'}</span>
            <span>{range === '24h' ? '12 PM' : 'Sep 15'}</span>
            <span>{range === '24h' ? '6 PM' : 'Sep 17'}</span>
            <span>{range === '24h' ? 'Now' : 'Today'}</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="bt-options-row">
    <button type="button" class="ctrl-button">Options...</button>
  </div>
</SettingsPanel>
