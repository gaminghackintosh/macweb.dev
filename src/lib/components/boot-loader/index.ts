// ═══════════════════════════════════════════════════════════════════
//
//  BOOT LOADER — central export for all boot screen modes
//  Import mode-specific boot screens:
//    - $lib/components/boot-loader/modes/modern (macOS Svelte 5)
//    - $lib/components/boot-loader/modes/classic (System 7)
//  To add a new mode: create a new folder in modes/ and add export here
//
// ═══════════════════════════════════════════════════════════════════

export { default as ModernBootScreen } from './modes/modern/BootScreen.svelte';
export { default as ClassicBootScreen } from './modes/classic/BootScreen.svelte';
