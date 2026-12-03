import { base } from '$app/paths';
import type { GitHubStatus } from '$lib/types/github';

const FALLBACK_STATUS: GitHubStatus = {
  repository: 'gaminghackintosh/macweb.dev',
  url: 'https://github.com/gaminghackintosh/macweb.dev',
  stars: 0,
  forks: 0,
  openIssues: 0,
  contributors: 0,
  latestCommit: {
    sha: '',
    message: 'No data yet',
    url: 'https://github.com/gaminghackintosh/macweb.dev/commits/svelte-new'
  },
  latestRelease: null,
  ciStatus: 'unknown',
  ciUrl: 'https://github.com/gaminghackintosh/macweb.dev/actions',
  updatedAt: null
};

class GitHubStatusStore {
  data = $state<GitHubStatus>(FALLBACK_STATUS);
  loading = $state(false);
  error = $state<string | null>(null);
  private loaded = false;
  private inflight: Promise<GitHubStatus> | null = null;

  async load(force = false): Promise<GitHubStatus> {
    if (this.loaded && !force) return this.data;
    if (this.inflight) return this.inflight;

    this.loading = true;
    this.error = null;
    const url = `${base}/data/github-status.json`;

    this.inflight = fetch(url, { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const json = (await response.json()) as Partial<GitHubStatus>;
        this.data = {
          ...FALLBACK_STATUS,
          ...json,
          latestCommit: {
            ...FALLBACK_STATUS.latestCommit,
            ...(json.latestCommit ?? {})
          }
        };
        this.loaded = true;
        return this.data;
      })
      .catch((err) => {
        this.error = err instanceof Error ? err.message : 'Failed to load GitHub status';
        return this.data;
      })
      .finally(() => {
        this.loading = false;
        this.inflight = null;
      });

    return this.inflight;
  }
}

export const githubStatus = new GitHubStatusStore();
