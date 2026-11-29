import type { Component } from 'svelte';

import {
  BatteryFull,
  Bluetooth,
  Globe,
  Gamepad2,
  Headphones,
  Keyboard,
  Mouse,
  Network,
  Printer,
  Search,
  ShieldCheck,
  Sparkles,
  Folder,
  Wifi
} from '@lucide/svelte';

import Notification_Icon from '$lib/assets/icons/Settings_menuSections/Second_Part/notifications.png';
import Sounds_Icon from '$lib/assets/icons/Settings_menuSections/Second_Part/Sounds.webp';
import Focus_Icon from '$lib/assets/icons/Settings_menuSections/Second_Part/Focus.webp';
import ScreenTime_Icon from '$lib/assets/icons/Settings_menuSections/Second_Part/Screen_Time.webp';
import GeneralSettings_Icon from '$lib/assets/icons/apps/Light_Themes/settings_1.png';
import Appearance_Icon from '$lib/assets/icons/Settings_menuSections/General/Appearance.png';
import Accessibility_Icon from '$lib/assets/icons/Settings_menuSections/General/Accessibility.png';
import ControlCenter_Icon from '$lib/assets/icons/Settings_menuSections/General/Control_Center.svg';
import Siri_Icon from '$lib/assets/icons/Settings_menuSections/General/Siri.webp';
import Security_Icon from '$lib/assets/icons/Settings_menuSections/General/security_privacy.png';
import DesktopAndDock_Icon from '$lib/assets/icons/Settings_menuSections/Personalization/DesktopAndDock.png';
import Displays_Icon from '$lib/assets/icons/Settings_menuSections/Personalization/Displays.png';
import Wallpapers_Icon from '$lib/assets/icons/Settings_menuSections/Personalization/Wallpapers.png';
import ScreenSaver_Icon from '$lib/assets/icons/Settings_menuSections/Personalization/ScreenSaver.svg';
import EnergySaver_Icon from '$lib/assets/icons/Settings_menuSections/Personalization/Energy_Saver.svg';
import Users_Icon from '$lib/assets/icons/Settings_menuSections/Security/Users.png';
import LockScreen_Icon from '$lib/assets/icons/Settings_menuSections/Security/lockScreen.svg';
import LoginPass_Icon from '$lib/assets/icons/Settings_menuSections/Security/LoginPass.svg';
import Pass_Icon from '$lib/assets/icons/Settings_menuSections/OtherPart/Passwords_dark.png';
import Mail_Icon from '$lib/assets/icons/Settings_menuSections/OtherPart/mail.png';
import GameCenter_Icon from '$lib/assets/icons/Settings_menuSections/OtherPart/Game_Center.png';
import Wallet_Icon from '$lib/assets/icons/Settings_menuSections/OtherPart/Wallet.png';

import {
  AccessibilitySettings,
  AppearanceSettings,
  BluetoothSettings,
  ControlCenterSettings,
  DesktopDockSettings,
  DisplaysSettings,
  EnergySaverSettings,
  FocusSettings,
  GameCenterSettings,
  GameControllersSettings,
  GeneralSettings,
  InternetAccountsSettings,
  KeyboardSettings,
  LockscreenSettings as LockScreenSettings,
  LoginpasswordSettings as LoginPasswordSettings,
  MouseSettings,
  NetworkSettings,
  NotificationsSettings,
  PasswordsSettings,
  PrivacySettings,
  PrintersSettings,
  ScreenSaverSettings,
  SiriSettings,
  SoundSettings,
  UsersgroupsSettings as UsersSettings,
  VPNSettings,
  WalletSettings,
  WallpaperSettings,
  WiFiSettings
} from '$lib/features/settings/Settings_Components/panels';
import ScreenTimePanel from './panels/ScreenTimePanel.svelte';
import LoginItemsPanel from './panels/LoginItemsPanel.svelte';
import SpotlightPanel from './panels/SpotlightPanel.svelte';
import TrackpadPanel from './panels/TrackpadPanel.svelte';
import AirPodsPanel from './panels/AirPodsPanel.svelte';

type IconComponent = Component<{ size?: number; strokeWidth?: number }>;

export interface MenuItem {
  id: string;
  label: string;
  icon: string | IconComponent;
  iconType: 'image' | 'svg' | 'emoji' | 'lucide';
  accent?: string;
  badge?: string;
}

export interface MenuSection {
  id: string;
  items: MenuItem[];
}

export const PANELS: Record<string, Component> = {
  wifi: WiFiSettings,
  bluetooth: BluetoothSettings,
  network: NetworkSettings,
  vpn: VPNSettings,

  notifications: NotificationsSettings,
  sound: SoundSettings,
  focus: FocusSettings,
  screentime: ScreenTimePanel,

  general: GeneralSettings,
  appearance: AppearanceSettings,
  accessibility: AccessibilitySettings,
  controlcenter: ControlCenterSettings,
  appleintelligence: SiriSettings,
  spotlight: SpotlightPanel,
  privacy: PrivacySettings,

  desktopdock: DesktopDockSettings,
  displays: DisplaysSettings,
  wallpaper: WallpaperSettings,
  screensaver: ScreenSaverSettings,
  battery: EnergySaverSettings,

  usersgroups: UsersSettings,
  loginitems: LoginItemsPanel,
  lockscreen: LockScreenSettings,
  loginpassword: LoginPasswordSettings,

  passwords: PasswordsSettings,
  internetaccounts: InternetAccountsSettings,
  gamecenter: GameCenterSettings,
  wallet: WalletSettings,

  airpods: AirPodsPanel,
  keyboard: KeyboardSettings,
  mouse: MouseSettings,
  trackpad: TrackpadPanel,
  gamecontrollers: GameControllersSettings,
  printersscanners: PrintersSettings
};

export const MENU_SECTIONS: MenuSection[] = [
  {
    id: 'network',
    items: [
      { id: 'wifi', label: 'Wi-Fi', icon: Wifi, iconType: 'lucide', accent: '#0a84ff' },
      {
        id: 'bluetooth',
        label: 'Bluetooth',
        icon: Bluetooth,
        iconType: 'lucide',
        accent: '#0a84ff'
      },
      { id: 'network', label: 'Network', icon: Globe, iconType: 'lucide', accent: '#0a84ff' },
      { id: 'vpn', label: 'VPN', icon: ShieldCheck, iconType: 'lucide', accent: '#5e5ce6' }
    ]
  },
  {
    id: 'system',
    items: [
      {
        id: 'notifications',
        label: 'Notifications',
        icon: Notification_Icon,
        iconType: 'image',
        accent: '#ff453a'
      },
      { id: 'sound', label: 'Sound', icon: Sounds_Icon, iconType: 'image', accent: '#ff453a' },
      { id: 'focus', label: 'Focus', icon: Focus_Icon, iconType: 'image', accent: '#5e5ce6' },
      {
        id: 'screentime',
        label: 'Screen Time',
        icon: ScreenTime_Icon,
        iconType: 'image',
        accent: '#ff9f0a'
      }
    ]
  },
  {
    id: 'general',
    items: [
      {
        id: 'general',
        label: 'General',
        icon: GeneralSettings_Icon,
        iconType: 'image',
        accent: '#8e8e93'
      },
      {
        id: 'appearance',
        label: 'Appearance',
        icon: Appearance_Icon,
        iconType: 'image',
        accent: '#0a84ff'
      },
      {
        id: 'accessibility',
        label: 'Accessibility',
        icon: Accessibility_Icon,
        iconType: 'image',
        accent: '#0a84ff'
      },
      {
        id: 'controlcenter',
        label: 'Control Center',
        icon: ControlCenter_Icon,
        iconType: 'image',
        accent: '#5e5ce6'
      },
      {
        id: 'appleintelligence',
        label: 'Apple Intelligence & Siri',
        icon: Sparkles,
        iconType: 'lucide',
        accent: '#5e5ce6'
      },
      { id: 'spotlight', label: 'Spotlight', icon: Search, iconType: 'lucide', accent: '#0a84ff' },
      {
        id: 'privacy',
        label: 'Privacy & Security',
        icon: Security_Icon,
        iconType: 'image',
        accent: '#30d158'
      }
    ]
  },
  {
    id: 'personal',
    items: [
      {
        id: 'desktopdock',
        label: 'Desktop & Dock',
        icon: DesktopAndDock_Icon,
        iconType: 'image',
        accent: '#0a84ff'
      },
      {
        id: 'displays',
        label: 'Displays',
        icon: Displays_Icon,
        iconType: 'image',
        accent: '#0a84ff'
      },
      {
        id: 'wallpaper',
        label: 'Wallpaper',
        icon: Wallpapers_Icon,
        iconType: 'image',
        accent: '#30d158'
      },
      {
        id: 'screensaver',
        label: 'Screen Saver',
        icon: ScreenSaver_Icon,
        iconType: 'image',
        accent: '#5e5ce6'
      },
      { id: 'battery', label: 'Battery', icon: BatteryFull, iconType: 'lucide', accent: '#30d158' }
    ]
  },
  {
    id: 'security',
    items: [
      {
        id: 'lockscreen',
        label: 'Lock Screen',
        icon: LockScreen_Icon,
        iconType: 'image',
        accent: '#0a84ff'
      },
      {
        id: 'loginpassword',
        label: 'Login Password',
        icon: LoginPass_Icon,
        iconType: 'image',
        accent: '#0a84ff'
      },
      {
        id: 'usersgroups',
        label: 'Users & Groups',
        icon: Users_Icon,
        iconType: 'image',
        accent: '#0a84ff'
      },
      {
        id: 'loginitems',
        label: 'Login Items & Extensions',
        icon: Folder,
        iconType: 'lucide',
        accent: '#0a84ff'
      }
    ]
  },
  {
    id: 'accounts',
    items: [
      {
        id: 'passwords',
        label: 'Passwords',
        icon: Pass_Icon,
        iconType: 'image',
        accent: '#ff9f0a'
      },
      {
        id: 'internetaccounts',
        label: 'Internet Accounts',
        icon: Mail_Icon,
        iconType: 'image',
        accent: '#0a84ff'
      },
      {
        id: 'gamecenter',
        label: 'Game Center',
        icon: GameCenter_Icon,
        iconType: 'image',
        accent: '#ff2d55'
      },
      {
        id: 'wallet',
        label: 'Wallet & Apple Pay',
        icon: Wallet_Icon,
        iconType: 'image',
        accent: '#ff453a'
      }
    ]
  },
  {
    id: 'hardware',
    items: [
      {
        id: 'airpods',
        label: 'AirPods Pro',
        icon: Headphones,
        iconType: 'lucide',
        accent: '#0a84ff'
      },
      { id: 'keyboard', label: 'Keyboard', icon: Keyboard, iconType: 'lucide', accent: '#8e8e93' },
      { id: 'mouse', label: 'Mouse', icon: Mouse, iconType: 'lucide', accent: '#8e8e93' },
      { id: 'trackpad', label: 'Trackpad', icon: Mouse, iconType: 'lucide', accent: '#8e8e93' },
      {
        id: 'gamecontrollers',
        label: 'Game Controllers',
        icon: Gamepad2,
        iconType: 'lucide',
        accent: '#5e5ce6'
      },
      {
        id: 'printersscanners',
        label: 'Printers & Scanners',
        icon: Printer,
        iconType: 'lucide',
        accent: '#8e8e93'
      }
    ]
  }
];
