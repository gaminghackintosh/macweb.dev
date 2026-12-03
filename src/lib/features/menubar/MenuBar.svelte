<script lang="ts">
  import AppleIcon from '$components/AppleIcon.svelte';
  import { windowManager } from '$lib/stores/windowManager.svelte';
  import { wifiState } from '$lib/stores/wifi.svelte';
  import { bluetoothState } from '$lib/stores/bluetooth.svelte';

  import MenuBarClock from './MenuBar/MenuBarClock.svelte';
  import MenuBarStatusIcon from './MenuBar/MenuBarStatusIcon.svelte';
  import ControlCenter from './MenuBar/ControlCenter.svelte';
  import DisplayPanel from './MenuBar/DisplayPanel.svelte';
  import { APPLE_MENU_OPTIONS, MENU_OPTIONS, type AppleMenuOption } from './MenuBar/constants';

  import batteryIcon from '$lib/assets/icons/menuBar/battery_charge.png';
  import wifiIcon from '$lib/assets/icons/menuBar/wi-fi.png';
  import controlCenterIcon from '$lib/assets/icons/menuBar/control_center.svg';

  import AboutThisMac from './AboutThisMac/ATM.svelte';

  // ─── Menu-bar status artwork ──────────────────────────────────────
  const wifiIconOff = ''; // TODO: disabled Wi-Fi icon
  const bluetoothIcon = ''; // TODO: Bluetooth menu-bar icon
  const bluetoothIconOff = ''; // TODO: disabled Bluetooth icon

  interface Props {
    activeApp?: string | null;
    onCloseWindow?: () => void;
    onMinimizeWindow?: () => void;
    onZoomWindow?: () => void;
  }

  let { activeApp, onCloseWindow, onMinimizeWindow, onZoomWindow }: Props = $props();

  // ─── Menu states ──────────────────────────────────────────────────
  let activeMenu = $state<string | null>(null);
  let showCC = $state(false);
  let showDisplay = $state(false);
  let showAbout = $state(false);
  const closeCC = () => (showCC = false);
  const closeDisplay = () => (showDisplay = false);
  const closeAbout = () => (showAbout = false);

  function resetDropdownAnimation(event: AnimationEvent) {
    (event.currentTarget as HTMLElement).classList.remove('menuBar__dropdown--settled');
  }

  function markDropdownSettled(event: AnimationEvent) {
    (event.currentTarget as HTMLElement).classList.add('menuBar__dropdown--settled');
  }

  // ─── Connectivity states ──────────────────────────────────────────
  let airdrop = $state(false);

  // ─── Quick actions ────────────────────────────────────────────────
  let focus = $state(false);
  let stageManager = $state(false);
  let screenMirror = $state(false);

  // ─── Sliders ──────────────────────────────────────────────────────
  let brightness = $state(75);
  let volume = $state(55);

  // ─── Refs ─────────────────────────────────────────────────────────
  let barEl: HTMLDivElement | null = $state(null);

  // ─── Active app / window actions ──────────────────────────────────
  const activeAppId = $derived(activeApp || windowManager.activeWin || 'finder');
  const appName = $derived(activeAppId.charAt(0).toUpperCase() + activeAppId.slice(1));

  function closeActiveWindow() {
    if (onCloseWindow) onCloseWindow();
    else if (windowManager.activeWin) windowManager.closeWindow(windowManager.activeWin);
  }

  function minimizeActiveWindow() {
    if (onMinimizeWindow) onMinimizeWindow();
    else if (windowManager.activeWin) windowManager.minimizeWindow(windowManager.activeWin);
  }

  function zoomActiveWindow() {
    if (onZoomWindow) onZoomWindow();
    else if (windowManager.activeWin) windowManager.maximizeWindow(windowManager.activeWin);
  }

  // ─── Close menus on outside click ─────────────────────────────────
  $effect(() => {
    if (!activeMenu) return;
    const handle = (event: MouseEvent) => {
      if (barEl && !barEl.contains(event.target as Node)) activeMenu = null;
    };
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  });

  // ─── Handlers ─────────────────────────────────────────────────────
  function handleAppleClick(event: MouseEvent) {
    event.stopPropagation();
    activeMenu = activeMenu === ' ' ? null : ' ';
  }

  function handleMenuItemClick(item: string) {
    activeMenu = activeMenu === item ? null : item;
  }

  function handleAppleMenuSelect(opt: AppleMenuOption) {
    if (opt.id === 'about') {
      showAbout = true;
      activeMenu = null;
      return;
    }
    if (opt.id === 'settings') {
      windowManager.openApp('settings');
      activeMenu = null;
      return;
    }
    activeMenu = null;
  }

  function handleMenuAction(opt: string) {
    switch (opt) {
      case 'About This Mac':
        showAbout = true;
        break;
      case 'Minimize':
        minimizeActiveWindow();
        break;
      case 'Zoom':
        zoomActiveWindow();
        break;
      case 'Close Window':
        closeActiveWindow();
        break;
      default:
        break;
    }
    activeMenu = null;
  }

  function handleCCClick() {
    if (showDisplay) {
      showDisplay = false;
      return;
    }
    showCC = !showCC;
  }

  function handleCCMouseDown(event: MouseEvent) {
    if (showCC || showDisplay) event.stopPropagation();
  }

  function openDisplay() {
    showCC = false;
    showDisplay = true;
  }

  function backToControlCenter() {
    showDisplay = false;
    showCC = true;
  }

  const leftItems = $derived([' ', appName, 'File', 'Edit', 'View', 'Window', 'Help']);
</script>

<div class="menuBar" bind:this={barEl}>
  <div class="menuBar__left">
    {#each leftItems as item, i (i)}
      <div class="menuBar__itemWrapper">
        <span
          class="menuBar__item"
          class:isClickable={i > 1 || i === 0}
          class:isActive={activeMenu === item}
          class:isBold={i <= 1}
          class:isApple={i === 0}
        >
          {#if i === 0}
            <AppleIcon />
          {:else}
            {item}
          {/if}
        </span>

        {#if i > 1 || i === 0}
          <div
            class="menuBar__item-click-overlay"
            role="presentation"
            onclick={i === 0 ? handleAppleClick : () => handleMenuItemClick(item)}
          ></div>
        {/if}

        {#if activeMenu === ' ' && i === 0}
          <div
            class="menuBar__dropdown apple-menu"
            onanimationstart={resetDropdownAnimation}
            onanimationend={markDropdownSettled}
          >
            {#each APPLE_MENU_OPTIONS as opt (opt.id)}
              {#if opt.type === 'divider'}
                <div class="menuBar__dropdownDivider"></div>
              {:else}
                <div
                  class="menuBar__dropdownItem"
                  role="presentation"
                  onclick={() => handleAppleMenuSelect(opt)}
                >
                  <span class="menuBar__dropdownLabel">
                    {opt.dynamicApp ? `${opt.label} ${appName}…` : opt.label}{opt.dynamicUser
                      ? ' Mari Vessence…'
                      : ''}
                  </span>
                  {#if opt.shortcut}
                    <span class="menuBar__dropdownShortcut">{opt.shortcut}</span>
                  {/if}
                  {#if opt.submenu}
                    <span class="menuBar__dropdownIcon">›</span>
                  {/if}
                </div>
              {/if}
            {/each}
          </div>
        {/if}

        {#if activeMenu === item && MENU_OPTIONS[item]}
          <div
            class="menuBar__dropdown"
            onanimationstart={resetDropdownAnimation}
            onanimationend={markDropdownSettled}
          >
            {#each MENU_OPTIONS[item] as opt, idx (idx)}
              <div
                class="menuBar__dropdownItem"
                role="presentation"
                onclick={() => handleMenuAction(opt)}
              >
                {opt}
              </div>
            {/each}
          </div>
        {/if}
      </div>
    {/each}
  </div>

  <div class="menuBar__right">
    <div
      class="menuBar__controlCenterBtn"
      role="presentation"
      onclick={handleCCClick}
      onmousedown={handleCCMouseDown}
    >
      <img src={controlCenterIcon} alt="Control Center" class="menuBar__iconImg" />
    </div>
    <img src={batteryIcon} alt="Battery" class="menuBar__iconImg" />
    <MenuBarStatusIcon
      name="Wifi"
      label="Wi-Fi"
      enabled={wifiState.enabled}
      onSrc={wifiIcon}
      offSrc={wifiIconOff}
    />
    <MenuBarStatusIcon
      name="Bluetooth"
      label="Bluetooth"
      enabled={bluetoothState.enabled}
      onSrc={bluetoothIcon}
      offSrc={bluetoothIconOff}
    />
    <MenuBarClock />
  </div>
</div>

{#if showCC}
  <ControlCenter
    bind:airdrop
    bind:focus
    bind:stageManager
    bind:screenMirror
    bind:brightness
    bind:volume
    onClose={closeCC}
    onOpenDisplay={openDisplay}
  />
{:else if showDisplay}
  <DisplayPanel
    {brightness}
    onBrightnessChange={(value) => (brightness = value)}
    onBack={backToControlCenter}
    onClose={closeDisplay}
  />
{/if}

{#if showAbout}
  <AboutThisMac onClose={closeAbout} />
{/if}
