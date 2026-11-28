<script lang="ts">
  import { onDestroy } from 'svelte';
  import { APPS } from '$lib/constants/apps';
  import { theme } from '$lib/stores/theme.svelte';
  import { windowManager } from '$lib/stores/windowManager.svelte';
  import type { AppDescriptor } from '$lib/types';
  import AssetIcon from './AssetIcon.svelte';

  type DockEntry = AppDescriptor | { type: 'divider' };

  const GITHUB_APP = {
    id: 'github',
    name: 'View Source by GitHub',
    isLink: true,
    url: 'https://github.com/gaminghackintosh/macweb.dev',
    icon: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
  };

  const baseIconSize = 58;
  const maxScale = 1.1;
  const sigma = 62;
  const lift = 22;

  const ids = ['finder', 'safari', 'calendar', 'music', 'divider-1', 'notes', 'calculator', 'terminal', 'settings'];
  const dockApps: DockEntry[] = ids.map((id) =>
    id === 'divider-1' ? { type: 'divider' as const } : (APPS.find((app) => app.id === id)! as AppDescriptor)
  );
  const appEntries = dockApps.filter((app): app is AppDescriptor => !('type' in app));

  let mainDock: HTMLDivElement | null = $state(null);
  let githubDock: HTMLDivElement | null = $state(null);
  let itemEls: Record<string, HTMLDivElement | null> = $state({});
  let githubEl: HTMLDivElement | null = $state(null);
  let raf: number | null = null;

  function centersFor(container: HTMLDivElement | null, elements: (HTMLDivElement | null)[]) {
    if (!container) return [];
    const containerRect = container.getBoundingClientRect();
    return elements.map((el) => {
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      return (rect.left + rect.right) / 2 - containerRect.left;
    });
  }

  let mainCenters: number[] = [];
  let githubCenters: number[] = [];
  let mouseX: number | null = null;

  function applyMagnification() {
    raf = null;
    const applyTo = (elements: (HTMLDivElement | null)[], centers: number[]) => {
      elements.forEach((el, i) => {
        if (!el) return;
        if (mouseX == null) {
          el.style.transform = '';
          el.style.zIndex = '';
          return;
        }
        const distance = mouseX - (centers[i] ?? 0);
        const scale = 1 + (maxScale - 1) * Math.exp(-(distance * distance) / (2 * sigma * sigma));
        const raise = (lift * (scale - 1)) / (maxScale - 1);
        el.style.transform = `translateZ(0) scale(${scale.toFixed(3)}) translateY(${-raise.toFixed(2)}px)`;
        el.style.zIndex = scale > 1.015 ? '50' : '';
      });
    };

    applyTo(appEntries.map((app) => itemEls[app.id]), mainCenters);
    applyTo([githubEl], githubCenters);
  }

  function schedule() {
    if (raf == null) raf = requestAnimationFrame(applyMagnification);
  }

  function enter(container: HTMLDivElement | null, isMain: boolean) {
    if (isMain) {
      mainCenters = centersFor(container, appEntries.map((app) => itemEls[app.id]));
    } else {
      githubCenters = centersFor(container, [githubEl]);
    }
    container?.classList.add('dock--interacting');
  }

  function move(container: HTMLDivElement | null, event: MouseEvent) {
    if (!container) return;
    mouseX = event.clientX - container.getBoundingClientRect().left;
    schedule();
  }

  function leave(container: HTMLDivElement | null) {
    mouseX = null;
    schedule();
    container?.classList.remove('dock--interacting');
  }

  function launch(app: { id: string; isLink?: boolean; url?: string }) {
    if (app.isLink) window.open(app.url, '_blank');
    else windowManager.openApp(app.id);
  }

  onDestroy(() => {
    if (raf != null) cancelAnimationFrame(raf);
  });
</script>

<div class="dock-container">
  <div
    class="dock"
    bind:this={mainDock}
    onmouseenter={() => enter(mainDock, true)}
    onmousemove={(event) => move(mainDock, event)}
    onmouseleave={() => leave(mainDock)}
    role="toolbar"
    tabindex="0"
    aria-label="Dock"
  >
    {#each dockApps as app, index (index)}
      {#if 'type' in app}
        <div class="dock__separator" aria-hidden="true"></div>
      {:else}
        <div class="dock__item-wrapper">
          <div
            class="dock__item"
            bind:this={itemEls[app.id]}
            onclick={() => launch(app)}
            onkeydown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                launch(app);
              }
            }}
            role="button"
            tabindex="0"
            aria-label={`Launch ${app.name} app`}
            style="contain:layout style"
          >
            <div class="dock__tooltip" role="tooltip">{app.name}</div>
            <AssetIcon
              path={app.iconPath}
              pathLight={app.iconPathLight}
              fallback={app.icon}
              size={baseIconSize}
              alt={app.name}
              isLightTheme={theme.isLightTheme}
              imgStyle="width:{baseIconSize}px;height:{baseIconSize}px"
            />
            <div class="dock__indicator">
              {#if windowManager.openApps.includes(app.id)}
                <div
                  class="dock__indicator-dot"
                  class:dock__indicator-dot--minimized={windowManager.minimizedApps.includes(app.id)}
                ></div>
              {/if}
            </div>
          </div>
        </div>
      {/if}
    {/each}
  </div>

  <div
    class="dock dock--github"
    bind:this={githubDock}
    onmouseenter={() => enter(githubDock, false)}
    onmousemove={(event) => move(githubDock, event)}
    onmouseleave={() => leave(githubDock)}
    role="toolbar"
    tabindex="0"
    aria-label="GitHub"
  >
    <div class="dock__item-wrapper">
      <div
        class="dock__item"
        bind:this={githubEl}
        onclick={() => launch(GITHUB_APP)}
        onkeydown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            launch(GITHUB_APP);
          }
        }}
        role="button"
        tabindex="0"
        aria-label={GITHUB_APP.name}
        style="contain:layout style"
      >
        <div class="dock__tooltip" role="tooltip">{GITHUB_APP.name}</div>
        <div class="dock__icon-wrapper dock__icon-wrapper--white-bg">
          <img
            src={GITHUB_APP.icon}
            alt={GITHUB_APP.name}
            draggable="false"
            loading="lazy"
            decoding="async"
            style="width:{baseIconSize}px;height:{baseIconSize}px"
          />
        </div>
        <div class="dock__indicator"></div>
      </div>
    </div>
  </div>
</div>
