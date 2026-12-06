<script lang="ts">
  import { base } from '$app/paths';
  import { page } from '$app/state';

  import errorFavicon96 from '$lib/assets/icons/error-page/favicons/favicon-96x96.png';
  import errorFaviconSvg from '$lib/assets/icons/error-page/favicons/favicon.svg';
  import errorFaviconIco from '$lib/assets/icons/error-page/favicons/favicon.ico';
  import errorAppleTouchIcon from '$lib/assets/icons/error-page/favicons/apple-touch-icon.png';
  import errorManifest from '$lib/assets/icons/error-page/favicons/site.webmanifest?url';
  import errorMainImg from '$lib/assets/icons/error-page/favicons/error-icon.png';

  const errorLabel = $derived(page.status === 404 ? 'NOT FOUND' : 'ERROR');
  const errorHeading = $derived(
    page.status === 404 ? 'This page does not exist' : 'Something went wrong'
  );
</script>

<svelte:head>
  <title>{page.status} · {errorLabel}</title>
  <link rel="icon" type="image/png" href={errorFavicon96} sizes="96x96" />
  <link rel="icon" type="image/svg+xml" href={errorFaviconSvg} />
  <link rel="shortcut icon" href={errorFaviconIco} />
  <link rel="apple-touch-icon" sizes="180x180" href={errorAppleTouchIcon} />
  <link rel="manifest" href={errorManifest} />
</svelte:head>

<main class="error-page">
  <header class="error-header">
    <a class="error-brand" href={base || '/'} aria-label="Return to macweb desktop">
      <span class="error-brand__mark">⌘</span> macweb.dev
    </a>

    <nav class="error-nav" aria-label="Technology links">
      <a class="error-nav__link" href="https://svelte.dev" target="_blank" rel="noreferrer">
        <svg class="error-nav__icon error-nav__icon--svelte" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5.6 4.5c3.2-2.2 8.5-2.3 11.7-.3 2.5 1.5 3 3.7 1.3 4.7-1 .6-2.2.4-3.7-.2-2.1-.9-4.1-.9-5.8.2-1.1.7-1.2 1.5-.2 2.1.8.5 1.6.5 2.9.3 2.7-.5 5.3-.2 6.7 1.5 1.7 2.1.5 5.5-2.8 7-3.5 1.6-8.6.9-11.1-1.6-1.7-1.7-1.5-3.7.3-4.5 1.2-.5 2.3-.2 3.8.7 1.9 1.1 3.8 1.3 5.2.5 1.2-.7 1.2-1.6.2-2.2-.8-.5-1.8-.5-3.2-.3-2.6.4-5.1-.2-6.2-1.8-1.4-2.1-.4-4.7.9-6.4Z" />
        </svg>
        <span>svelte</span>
      </a>
      <a class="error-nav__link" href="https://svelte.dev/docs/kit" target="_blank" rel="noreferrer">
        <svg class="error-nav__icon error-nav__icon--kit" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.2 4.2h11.6L12 19.8 6.2 4.2Z" />
          <path d="m9.7 8.6 2.3 6.2 2.3-6.2H9.7Z" />
        </svg>
        <span>kit</span>
      </a>
      <a class="error-nav__link" href="https://vite.dev" target="_blank" rel="noreferrer">
        <svg class="error-nav__icon error-nav__icon--vite" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m12 2 10 17.5-10 2.5L2 19.5 12 2Z" />
          <path d="m12 5.5-4.3 11.8 4.3-1.8 4.3 1.8L12 5.5Z" />
        </svg>
        <span>vite</span>
      </a>
    </nav>

    <div class="error-meta">{page.status} · {errorLabel.toLowerCase()}</div>
  </header>

  <div class="error-page__grid">
    <div class="error-page__code">
      <span>diagnostic / {page.status}</span>
      <span>route unavailable</span>
      <span>request interrupted</span>
    </div>

    <section class="error-card" aria-labelledby="error-title">
      <div class="error-card__chrome">
        <span></span><span></span><span></span><code>macweb://error</code>
      </div>
      <div class="error-badge">STATUS {page.status} · {errorLabel}</div>
      <h1 id="error-title">signal<br />lost</h1>
      <code class="error-path">{page.url.pathname}</code>
      <div class="error-image-wrap">
        <img class="error-icon" src={errorMainImg} alt="A sad Finder icon indicating an error" />
      </div>
      <p class="error-message">
        {page.status === 404 ? 'The requested signal is outside the current map.' : errorHeading}
      </p>
      <p class="error-caption">The system is intact. The route is not.</p>
      <div class="error-actions">
        <a href={base || '/'} class="btn-primary">return to desktop</a>
        <a href={`${base}/safari`} class="btn-secondary">open safari</a>
      </div>
      <div class="error-card__footer">macweb.dev / system notice / {new Date().getFullYear()}</div>
    </section>

    <aside class="error-aside">
      <span class="error-aside__eyebrow">navigation assist</span>
      <div class="error-aside__copy">The address exists outside this desktop environment.</div>
      <div class="error-aside__links">
        <a href={base || '/'}>desktop</a>
        <a href={`${base}/safari`}>safari</a>
        <a href={`${base}/settings`}>system</a>
      </div>
      <p class="error-aside__note">
        Check the address, or use one of the local destinations to continue exploring macweb.dev.
      </p>
      <code class="error-aside__status">{page.error?.message ?? 'route unavailable'}</code>
    </aside>
  </div>

  <footer class="error-footer">
    <span>error / {page.status}</span>
    <span>{page.url.pathname}</span>
    <span>made with curiosity</span>
  </footer>
</main>
