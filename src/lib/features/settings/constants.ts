import type { IconName } from '$lib/icons/uiIcons';
import WifiBadgeIcon from '$lib/assets/icons/Settings_menuSections/Network_1/wi-fi_black.png';
import BluetoothBadgeIcon from '$lib/assets/icons/Settings_menuSections/Network_1/Bluetooth.png';
import NetworkBadgeIcon from '$lib/assets/icons/Settings_menuSections/Network_1/Network.png';

import Notification_Icon from '$lib/assets/icons/Settings_menuSections/Second_Part/notifications.png';
import Sounds_Icon from '$lib/assets/icons/Settings_menuSections/Second_Part/Sounds.webp';
import Focus_Icon from '$lib/assets/icons/Settings_menuSections/Second_Part/Focus.webp';
import ScreenTime_Icon from '$lib/assets/icons/Settings_menuSections/Second_Part/Screen_Time.webp';
import GeneralSettings_Icon from '$lib/assets/icons/apps/Light_Themes/settings_1.webp';

import Appearance_Icon from '$lib/assets/icons/Settings_menuSections/General_2/Appearance.png';
import Accessibility_Icon from '$lib/assets/icons/Settings_menuSections/General_2/Accessibility.png';
import Security_Icon from '$lib/assets/icons/Settings_menuSections/General_2/security_privacy.png';

import DesktopAndDock_Icon from '$lib/assets/icons/Settings_menuSections/Personalization_3/DesktopAndDock.png';
import Displays_Icon from '$lib/assets/icons/Settings_menuSections/Personalization_3/Displays.png';
import Wallpapers_Icon from '$lib/assets/icons/Settings_menuSections/Personalization_3/Wallpapers.png';

import Users_Icon from '$lib/assets/icons/Settings_menuSections/Security/Users.png';
import LockScreen_Icon from '$lib/assets/icons/Settings_menuSections/Security/lockScreen.svg';
import LoginPass_Icon from '$lib/assets/icons/Settings_menuSections/Security/LoginPass.svg';
import PasswordsIconLight from '$lib/assets/icons/Settings_menuSections/OtherPart/Passwords.png';
import PasswordsIconDark from '$lib/assets/icons/Settings_menuSections/OtherPart/Passwords_dark.png';
import Mail_Icon from '$lib/assets/icons/Settings_menuSections/OtherPart/mail.png';
import GameCenter_Icon from '$lib/assets/icons/Settings_menuSections/OtherPart/Game_Center.png';
import Wallet_Icon from '$lib/assets/icons/Settings_menuSections/OtherPart/Wallet.png';

import AppleIntelligence_Icon from '$lib/assets/icons/Settings_menuSections/General_2/Apple_Intelligence_AI.webp';
import SpotlightSettings_Icon from '$lib/assets/icons/Settings_menuSections/General_2/spotlight-tahoe-icon.png';

export interface MenuItem {
  id: string;
  label: string;
  icon: string | IconName;
  iconLight?: string;
  iconDark?: string;
  iconType: 'image' | 'image-badge' | 'ui';
  accent?: string;
  badge?: string;
}

export interface MenuSection {
  id: string;
  items: MenuItem[];
}

export const MENU_SECTIONS: MenuSection[] = [
  {
    id: 'connectivity',
    items: [
      {
        id: 'wifi',
        label: 'Wi-Fi',
        icon: WifiBadgeIcon,
        iconType: 'image-badge',
        accent: 'rgb(12, 121, 255)'
      },
      {
        id: 'bluetooth',
        label: 'Bluetooth',
        icon: BluetoothBadgeIcon,
        iconType: 'image',
        accent: '#0a84ff'
      },
      {
        id: 'network',
        label: 'Network',
        icon: NetworkBadgeIcon,
        iconType: 'image',
        accent: '#0a84ff'
      }
    ]
  },
  {
    id: 'preferences',
    items: [
      {
        id: 'general',
        label: 'General',
        icon: GeneralSettings_Icon,
        iconType: 'image',
        accent: '#8e8e93'
      },
      {
        id: 'accessibility',
        label: 'Accessibility',
        icon: Accessibility_Icon,
        iconType: 'image',
        accent: '#0a84ff'
      },
      {
        id: 'appearance',
        label: 'Appearance',
        icon: Appearance_Icon,
        iconType: 'image',
        accent: '#0a84ff'
      },
      {
        id: 'menubar',
        label: 'Menu Bar',
        icon: 'MenuBar',
        iconType: 'ui',
        accent: '#8e8e93'
      },
      {
        id: 'appleintelligence',
        label: 'Apple Intelligence & Siri',
        icon: AppleIntelligence_Icon,
        iconType: 'image',
        accent: '#5e5ce6'
      },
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
        id: 'spotlight',
        label: 'Spotlight',
        icon: SpotlightSettings_Icon,
        iconType: 'image',
        accent: '#0a84ff'
      },
      {
        id: 'wallpaper',
        label: 'Wallpaper',
        icon: Wallpapers_Icon,
        iconType: 'image',
        accent: '#30d158'
      }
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
      },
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
        icon: 'Folder',
        iconType: 'ui',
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
        icon: PasswordsIconLight,
        iconLight: PasswordsIconLight,
        iconDark: PasswordsIconDark,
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
      { id: 'keyboard', label: 'Keyboard', icon: 'Keyboard', iconType: 'ui', accent: '#8e8e93' },
      { id: 'mouse', label: 'Mouse', icon: 'Mouse', iconType: 'ui', accent: '#8e8e93' },
      { id: 'trackpad', label: 'Trackpad', icon: 'Mouse', iconType: 'ui', accent: '#8e8e93' },
      {
        id: 'printersscanners',
        label: 'Printers & Scanners',
        icon: 'Printer',
        iconType: 'ui',
        accent: '#8e8e93'
      }
    ]
  }
];
