<script lang="ts">
  import UiIcon from '$lib/components/icons/UiIcon.svelte';
  interface Props {
    query: string;
    engine?: string;
    onSearch: (query: string) => void;
    onHover?: (url: string | null) => void;
  }

  interface Topic {
    FirstURL?: string;
    Text?: string;
    Icon?: { URL?: string };
    Topics?: Topic[];
  }

  interface DdgResponse {
    Abstract?: string;
    AbstractText?: string;
    AbstractSource?: string;
    AbstractURL?: string;
    Answer?: string;
    DefinitionText?: string;
    DefinitionSource?: string;
    DefinitionURL?: string;
    Heading?: string;
    Image?: string;
    RelatedTopics?: Topic[];
    Results?: Topic[];
  }

  interface WikiResponse {
    query?: { search?: { title: string; snippet: string }[] };
  }

  interface Result {
    title: string;
    description: string;
    url: string;
    source: string;
  }

  let { query, engine = 'DuckDuckGo', onSearch, onHover }: Props = $props();

  const ENGINE_SEARCH: Record<string, string> = {
    DuckDuckGo: 'https://duckduckgo.com/?q=',
    Google: 'https://www.google.com/search?q=',
    Bing: 'https://www.bing.com/search?q='
  };
  const isPrivateEngine = $derived(engine === 'DuckDuckGo');
  const engineUrl = $derived(
    `${ENGINE_SEARCH[engine] ?? ENGINE_SEARCH.DuckDuckGo}${encodeURIComponent(query)}`
  );

  let draft = $state('');
  let results = $state<Result[]>([]);
  let answer = $state<string | null>(null);
  let summary = $state<{
    title: string;
    text: string;
    url: string;
    source: string;
    image?: string;
  } | null>(null);
  let loading = $state(true);
  let failed = $state(false);
  let controller: AbortController | null = null;

  const ddgUrl = $derived(`https://duckduckgo.com/?q=${encodeURIComponent(query)}`);

  function stripHtml(value: string) {
    return value
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
  }

  function hostOf(url: string) {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch {
      return 'duckduckgo.com';
    }
  }

  function topicTitle(topic: Topic) {
    return stripHtml(topic.Text ?? '').split(' - ')[0] || hostOf(topic.FirstURL ?? '');
  }

  function flattenTopics(topics: Topic[] = []) {
    return topics.flatMap((topic) => (topic.Topics?.length ? topic.Topics : [topic]));
  }

  $effect(() => {
    const term = query;
    draft = term;
    results = [];
    answer = null;
    summary = null;
    loading = true;
    failed = false;
    controller?.abort();
    controller = new AbortController();
    const signal = controller.signal;

    if (!isPrivateEngine) {
      loading = false;
      return () => controller?.abort();
    }

    void (async () => {
      const ddgRequest = fetch(
        `https://api.duckduckgo.com/?q=${encodeURIComponent(term)}&format=json&no_html=1&skip_disambig=1&t=macweb`,
        { signal }
      )
        .then((response) => response.json() as Promise<DdgResponse>)
        .catch(() => null);

      const wikiRequest = fetch(
        `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(term)}&srlimit=5&format=json&origin=*`,
        { signal }
      )
        .then((response) => response.json() as Promise<WikiResponse>)
        .catch(() => null);

      const [ddg, wiki] = await Promise.all([ddgRequest, wikiRequest]);
      if (signal.aborted) return;

      if (!ddg && !wiki) {
        failed = true;
        loading = false;
        return;
      }

      if (ddg) {
        const abstract = stripHtml(ddg.AbstractText || ddg.Abstract || '');
        if (abstract) {
          summary = {
            title: stripHtml(ddg.Heading || term),
            text: abstract,
            url: ddg.AbstractURL || ddgUrl,
            source: stripHtml(ddg.AbstractSource || 'DuckDuckGo'),
            image: ddg.Image?.startsWith('http') ? ddg.Image : undefined
          };
        }
        answer = stripHtml(ddg.Answer || ddg.DefinitionText || '') || null;

        const ddgResults = [...flattenTopics(ddg.RelatedTopics), ...flattenTopics(ddg.Results)]
          .filter((topic) => Boolean(topic.FirstURL))
          .map((topic) => ({
            title: topicTitle(topic),
            description: stripHtml(topic.Text ?? '')
              .replace(topicTitle(topic), '')
              .replace(/^[-–—]\s*/, ''),
            url: topic.FirstURL!,
            source: hostOf(topic.FirstURL!)
          }));
        results.push(...ddgResults);
      }

      if (wiki) {
        const wikiResults = (wiki.query?.search ?? []).map((item) => ({
          title: item.title,
          description: stripHtml(item.snippet),
          url: `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/ /g, '_'))}`,
          source: 'Wikipedia'
        }));
        results.push(...wikiResults);
      }

      results = results.slice(0, 8);
      loading = false;
    })();

    return () => controller?.abort();
  });

  function submit(event: SubmitEvent) {
    event.preventDefault();
    if (draft.trim() && draft.trim() !== query) onSearch(draft.trim());
  }

  function openFull() {
    window.open(engineUrl, '_blank', 'noopener,noreferrer');
  }
</script>

<div class="sf-res">
  <div class="sf-res__head">
    <div class="sf-res__brand" aria-label={engine}>
      <span class="sf-res__brand-mark">{engine.charAt(0)}</span>
      <span class="sf-res__brand-text">{engine}</span>
    </div>
    <form class="sf-res__form" onsubmit={submit}>
      <UiIcon name="Search" size={15} />
      <input
        bind:value={draft}
        placeholder={isPrivateEngine ? 'Search the web without being tracked' : `Search ${engine}`}
        spellcheck={false}
        aria-label={`Search ${engine}`}
      />
    </form>
    <button class="sf-res__open" onclick={openFull} title="Open full results in a new tab">
      <UiIcon name="ExternalLink" size={14} />
      <span>Open on {engine}</span>
    </button>
  </div>

  <div class="sf-res__content">
    <p class="sf-res__meta">
      {#if isPrivateEngine}
        {#if loading}
          Searching DuckDuckGo…
        {:else if results.length || summary || answer}
          Results for <strong>{query}</strong> · powered by DuckDuckGo &amp; Wikipedia
        {:else}
          No instant answers found for <strong>{query}</strong>
        {/if}
      {:else}
        Searching <strong>{engine}</strong> for “{query}”
      {/if}
    </p>

    {#if !isPrivateEngine}
      <div class="sf-res__external">
        <div class="sf-res__external-mark">{engine.charAt(0)}</div>
        <h2>Results open in a new tab</h2>
        <p>
          {engine} doesn't allow its pages to be embedded. Your search is ready — open it in the real
          web browser.
        </p>
        <button onclick={openFull}>Search {engine} <UiIcon name="ExternalLink" size={13} /></button>
      </div>
      <div class="sf-res__footer">
        <UiIcon name="ShieldCheck" size={13} />
        <span>Switch to DuckDuckGo in the address bar for private results here</span>
      </div>
    {:else if loading}
      <div class="sf-res__skeleton">
        <div class="sf-res__skeleton-line sf-res__skeleton-line--wide"></div>
        <div class="sf-res__skeleton-line"></div>
        <div class="sf-res__skeleton-line sf-res__skeleton-line--short"></div>
        <div class="sf-res__skeleton-card"></div>
        <div class="sf-res__skeleton-card"></div>
      </div>
    {:else}
      {#if answer}
        <div class="sf-res__answer">
          <UiIcon name="Sparkles" size={16} />
          <span>{answer}</span>
        </div>
      {/if}

      {#if summary}
        <a
          class="sf-res__summary"
          href={summary.url}
          target="_blank"
          rel="noreferrer"
          onmouseenter={() => onHover?.(summary?.url ?? null)}
          onmouseleave={() => onHover?.(null)}
        >
          {#if summary.image}
            <img src={summary.image} alt="" class="sf-res__summary-image" />
          {/if}
          <span class="sf-res__summary-copy">
            <span class="sf-res__summary-source">{summary.source}</span>
            <strong class="sf-res__summary-title">{summary.title}</strong>
            <span class="sf-res__summary-text">{summary.text}</span>
          </span>
        </a>
      {/if}

      {#if results.length}
        <div class="sf-res__list">
          {#each results as result, i (result.url + i)}
            <a
              class="sf-res__item"
              href={result.url}
              target="_blank"
              rel="noreferrer"
              onmouseenter={() => onHover?.(result.url)}
              onmouseleave={() => onHover?.(null)}
            >
              <span
                class="sf-res__favicon"
                style={`background: hsl(${(result.source.length * 47) % 360} 62% 46%)`}
              >
                {result.source.charAt(0).toUpperCase()}
              </span>
              <span class="sf-res__item-copy">
                <span class="sf-res__item-url">{result.source}</span>
                <strong class="sf-res__item-title">{result.title}</strong>
                {#if result.description}
                  <span class="sf-res__item-text">{result.description}</span>
                {/if}
              </span>
            </a>
          {/each}
        </div>
      {/if}

      {#if failed || (!results.length && !summary && !answer)}
        <div class="sf-res__empty">
          <UiIcon name="Globe" size={28} />
          <p>This page is a simulation, so full web pages can't be framed here.</p>
          <button class="sf-res__empty-btn" onclick={openFull}>
            Search “{query}” on DuckDuckGo
            <UiIcon name="ExternalLink" size={13} />
          </button>
        </div>
      {/if}

      <div class="sf-res__footer">
        <UiIcon name="ShieldCheck" size={13} />
        <span>Private search by default · no trackers, no profiling</span>
      </div>
    {/if}
  </div>
</div>
