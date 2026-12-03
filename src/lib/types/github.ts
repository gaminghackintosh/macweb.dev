export interface GitHubStatus {
  repository: string;
  url: string;
  stars: number;
  forks: number;
  openIssues: number;
  contributors: number;
  latestCommit: {
    sha: string;
    message: string;
    url: string;
  };
  latestRelease: string | null;
  ciStatus: 'success' | 'failure' | 'pending' | 'unknown' | string;
  ciUrl: string;
  updatedAt: string | null;
}
