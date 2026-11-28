<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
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

  const GITLAB_APP = {
    id: 'gitlab',
    name: 'View Source by GitLab',
    isLink: true,
    url: 'https://gitlab.com/marivessence/macweb.dev',
    icon: 'https://cdn.simpleicons.org/gitlab/FC6D26'
  };

  const LINK_APPS = [GITHUB_APP, GITLAB_APP];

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
  let linksDock: HTMLDivElement | null = $state(null);
  let itemEls: Record<string, HTMLDivElement | null> = $state({});
  let linkEls: (HTMLDivElement | null)[] = $state([]);
  let raf: number | null = null;

  let mainCenters: number[] = [];
  let linkCenters: number[] = [];
  let mainLeft = 0;
  let linksLeft = 0;
  let activeDock: 'main' | 'links' | null = null;
  let mouseX: number | null = null;

  function centersFor(container: HTMLDivElement, elements: (HTMLDivElement | null)[]) {
    const containerRect = container.getBoundingClientRect();
    return elements.map((el) => {
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      return (rect.left + rect.right) / 2 - containerRect.left;
    });
  }

  function applyMagnification() {
    raf = null;
    // Во время перетаскивания окна магнификация дока только нагружает
    // композитор и визуально не нужна (как в macos-web.app).
    if (document.querySelector('.app-window--dragging, .app-window--resizing')) return;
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
    applyTo(linkEls, linkCenters);
  }

  function schedule() {
    if (raf == null) raf = requestAnimationFrame(applyMagnification);
  }

  function measure(container: HTMLDivElement | null, isMain: boolean) {
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (isMain) {
      mainLeft = rect.left;
      mainCenters = centersFor(container, appEntries.map((app) => itemEls[app.id]));
    } else {
      linksLeft = rect.left;
      linkCenters = centersFor(container, linkEls);
    }
  }

  function enter(container: HTMLDivElement | null, isMain: boolean) {
    activeDock = isMain ? 'main' : 'links';
    measure(container, isMain);
    container?.classList.add('dock--interacting');
  }

  function move(container: HTMLDivElement | null, isMain: boolean, event: MouseEvent) {
    if (!container) return;
    // Геометрия контейнера кэшируется на enter/resize — без getBoundingClientRect
    // на каждом mousemove.
    mouseX = event.clientX - (isMain ? mainLeft : linksLeft);
    schedule();
  }

  function leave(container: HTMLDivElement | null) {
    mouseX = null;
    activeDock = null;
    schedule();
    container?.classList.remove('dock--interacting');
  }

  function launch(app: { id: string; isLink?: boolean; url?: string }) {
    if (app.isLink) window.open(app.url, '_blank');
    else windowManager.openApp(app.id);
  }

  function handleResize() {
    if (activeDock === 'main') measure(mainDock, true);
    else if (activeDock === 'links') measure(linksDock, false);
  }

  onMount(() => {
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  });

  onDestroy(() => {
    if (raf != null) cancelAnimationFrame(raf);
  });
</script>

<div class="dock-container">
  <div
    class="dock"
    bind:this={mainDock}
    onmouseenter={() => enter(mainDock, true)}
    onmousemove={(event) => move(mainDock, true, event)}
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
          <!-- Тултип лежит вне трансформируемого dock__item, поэтому не масштабируется и не поднимается вместе с иконкой -->
          <div class="dock__tooltip" role="tooltip">{app.name}</div>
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
          >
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
    bind:this={linksDock}
    onmouseenter={() => enter(linksDock, false)}
    onmousemove={(event) => move(linksDock, false, event)}
    onmouseleave={() => leave(linksDock)}
    role="toolbar"
    tabindex="0"
    aria-label="Source repositories"
  >
    {#each LINK_APPS as app, index (app.id)}
      <div class="dock__item-wrapper">
        <div class="dock__tooltip" role="tooltip">{app.name}</div>
        <div
          class="dock__item"
          bind:this={linkEls[index]}
          onclick={() => launch(app)}
          onkeydown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              launch(app);
            }
          }}
          role="button"
          tabindex="0"
          aria-label={app.name}
        >
          <div class="dock__icon-wrapper dock__icon-wrapper--white-bg">
            <img
              src={app.icon}
              alt={app.name}
              draggable="false"
              loading="lazy"
              decoding="async"
              style="width:{baseIconSize}px;height:{baseIconSize}px"
            />
          </div>
          <div class="dock__indicator"></div>
        </div>
      </div>
    {/each}
  </div>
</div>
