<script lang="ts">
  import type { Snippet } from 'svelte';

  // --- Базовые иконки приложений ---
  import settingsIcon from '$lib/assets/icons/apps/Light_Themes/settings_1.png';
  import notesIcon from '$lib/assets/icons/apps/Light_Themes/Notes.png';
  import launchpadIcon from '$lib/assets/icons/apps/Light_Themes/Launchpad.png';
  import calculatorIcon from '$lib/assets/icons/apps/Light_Themes/Calculator.png';
  import calendarIcon from '$lib/assets/icons/apps/Light_Themes/Calendrier.png';
  import safariIcon from '$lib/assets/icons/apps/Light_Themes/Safari.png';
  import finderIcon from '$lib/assets/icons/apps/Light_Themes/Finder.png';
  import musicIcon from '$lib/assets/icons/apps/Light_Themes/Apple_Music.png';

  // --- Сеть (Network) ---
  import WifiIcon from '$lib/assets/icons/Settings_menuSections/Network/Wi-Fi.png';
  import BluetoothIcon from '$lib/assets/icons/Settings_menuSections/Network/Bluetooth.png';
  import NetworkIcon from '$lib/assets/icons/Settings_menuSections/Network/Network.ico';
  import VPNIcon from '$lib/assets/icons/Settings_menuSections/Network/VPN.png';

  // --- Система (System) ---
  import NotificationsIcon from '$lib/assets/icons/Settings_menuSections/Second_Part/notifications.png';
  import SoundIcon from '$lib/assets/icons/Settings_menuSections/Second_Part/Sounds.webp';
  import FocusIcon from '$lib/assets/icons/Settings_menuSections/Second_Part/Focus.webp';
  import ScreentimeIcon from '$lib/assets/icons/Settings_menuSections/Second_Part/Screen_Time.webp';

  // --- Общие настройки (General) ---
  import AppearanceIcon from '$lib/assets/icons/Settings_menuSections/General/Appearance.png';
  import AccessibilityIcon from '$lib/assets/icons/Settings_menuSections/General/Accessibility.png';
  import ControlCenterIcon from '$lib/assets/icons/Settings_menuSections/General/Control_Center.svg';
  import SiriIcon from '$lib/assets/icons/Settings_menuSections/General/Siri.webp';
  import SecurityIcon from '$lib/assets/icons/Settings_menuSections/General/security_privacy.png';

  // --- Персонализация (Personalization) ---
  import WallpaperIcon from '$lib/assets/icons/Settings_menuSections/Personalization/Wallpapers.png';
  import DisplaysIcon from '$lib/assets/icons/Settings_menuSections/Personalization/Displays.png';
  import DesktopDockIcon from '$lib/assets/icons/Settings_menuSections/Personalization/DesktopAndDock.png';
  import ScreenSaverIcon from '$lib/assets/icons/Settings_menuSections/Personalization/ScreenSaver.svg';
  import EnergySaverIcon from '$lib/assets/icons/Settings_menuSections/Personalization/Energy_Saver.svg';

  // --- Безопасность и пользователи (Security & Users) ---
  import UsersIcon from '$lib/assets/icons/Settings_menuSections/Security/Users.png';
  import LockScreenIcon from '$lib/assets/icons/Settings_menuSections/Security/lockScreen.svg';
  import LoginPassIcon from '$lib/assets/icons/Settings_menuSections/Security/LoginPass.svg';
  import PasswordsIcon from '$lib/assets/icons/Settings_menuSections/OtherPart/Passwords_dark.png';
  import MailIcon from '$lib/assets/icons/Settings_menuSections/OtherPart/mail.png';
  import WalletIcon from '$lib/assets/icons/Settings_menuSections/OtherPart/Wallet.png';
  import GameCenterIcon from '$lib/assets/icons/Settings_menuSections/OtherPart/Game_Center.png';

  interface Props {
    title: string;
    description?: string;
    icon?: string;
    hideHeader?: boolean;
    children?: Snippet;
  }

  let { title, description, icon, hideHeader = false, children }: Props = $props();

  const iconPaths: Record<string, string> = {
    // Сеть (Network)
    wifi: WifiIcon,
    bluetooth: BluetoothIcon,
    network: NetworkIcon,
    vpn: VPNIcon,

    // Системные (System)
    notifications: NotificationsIcon,
    sound: SoundIcon,
    focus: FocusIcon,
    screentime: ScreentimeIcon,

    // Общие (General)
    settings: settingsIcon,
    general: settingsIcon,
    appearance: AppearanceIcon,
    accessibility: AccessibilityIcon,
    controlcenter: ControlCenterIcon,
    siri: SiriIcon,
    appleintelligence: SiriIcon,
    spotlight: SiriIcon,
    privacy: SecurityIcon,
    security: SecurityIcon,

    // Персонализация (Personalization)
    desktopdock: DesktopDockIcon,
    display: DisplaysIcon,
    displays: DisplaysIcon,
    wallpaper: WallpaperIcon,
    screensaver: ScreenSaverIcon,
    energysaver: EnergySaverIcon,
    battery: EnergySaverIcon,

    // Безопасность и пользователи (Security & Users)
    lockscreen: LockScreenIcon,
    loginpassword: LoginPassIcon,
    users: UsersIcon,
    passwords: PasswordsIcon,
    internetaccounts: MailIcon,
    gamecenter: GameCenterIcon,
    wallet: WalletIcon,

    // Устройства (Hardware)
    airpods: BluetoothIcon,
    keyboard: notesIcon,
    mouse: finderIcon,
    trackpad: finderIcon,
    loginitems: settingsIcon,
    printer: finderIcon,
    storage: calculatorIcon,

    // Дополнительные (прочие)
    notes: notesIcon,
    launchpad: launchpadIcon,
    calculator: calculatorIcon,
    calendar: calendarIcon,
    safari: safariIcon,
    finder: finderIcon,
    music: musicIcon,
    datetime: calendarIcon
  };

  const settingsIcons: Record<string, string> = {
    wifi: WifiIcon,
    bluetooth: BluetoothIcon,
    network: NetworkIcon,
    vpn: VPNIcon,
    NotificationsSettings: NotificationsIcon,
    SoundSettings: SoundIcon,
    FocusSettings: FocusIcon,
    ScreentimeSettings: ScreentimeIcon,
    GeneralSettings: settingsIcon,
    AppearanceSettings: AppearanceIcon,
    DesktopDockSettings: DesktopDockIcon,
    EnergySaverSettings: EnergySaverIcon,
    ControlCenterSettings: ControlCenterIcon,
    AccessibilitySettings: AccessibilityIcon,
    PrivacySettings: SecurityIcon,
    ScreenSaverSettings: ScreenSaverIcon,
    WallpaperSettings: WallpaperIcon
  };

  const iconSrc = $derived(
    icon ? (iconPaths[icon] ?? settingsIcons[icon] ?? settingsIcons.settings) : undefined
  );
</script>

<div class="settings-panel">
  {#if !hideHeader}
    <div class="panel-header">
      {#if icon}
        <div class="panel-icon">
          {#if iconSrc}
            <img src={iconSrc} alt={title} />
          {/if}
        </div>
      {/if}
      <h2 class="panel-title">{title}</h2>
      {#if description}<p class="panel-description">{description}</p>{/if}
    </div>
  {/if}
  <div class="panel-body">
    {@render children?.()}
  </div>
</div>
