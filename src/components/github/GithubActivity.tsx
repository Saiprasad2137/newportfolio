import { useEffect, useState, useCallback } from 'react';
import { ExternalLink, GitFork, Star, RefreshCw, AlertCircle } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';
import { logger } from '../../utils/logger';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

interface GitHubProfile {
  public_repos: number;
  followers: number;
  html_url: string;
}

interface CachedGitHubState {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  fetchedAt: number;
}

const GITHUB_USER = 'Saiprasad2137';
const CACHE_KEY = `gh_activity_${GITHUB_USER}_compact_v2`;
const CACHE_TTL_MS = 15 * 60 * 1000;

export function GithubActivity() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadGitHubData = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(null);

    if (!forceRefresh) {
      try {
        const cachedRaw = window.sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as CachedGitHubState;
          if (Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
            setProfile(cached.profile);
            setRepos(cached.repos);
            setLoading(false);
            return;
          }
        }
      } catch {
        // Ignore invalid cache
      }
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    try {
      const [profileRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USER}`, { signal: controller.signal }),
        fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=3`, {
          signal: controller.signal,
        }),
      ]);

      if (!profileRes.ok || !reposRes.ok) {
        throw new Error(`GitHub API returned ${profileRes.status}/${reposRes.status}`);
      }

      const profileJson = (await profileRes.json()) as GitHubProfile;
      const reposJson = (await reposRes.json()) as GitHubRepo[];

      setProfile(profileJson);
      setRepos(reposJson);

      try {
        const payload: CachedGitHubState = {
          profile: profileJson,
          repos: reposJson,
          fetchedAt: Date.now(),
        };
        window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage errors
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to reach GitHub API';
      logger.warn('GithubActivity', 'Failed to fetch GitHub repositories', { error: msg });
      setError('Live GitHub repositories could not be loaded right now (offline or rate-limited).');
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadGitHubData(false);
  }, [loadGitHubData]);

  return (
    <section id="github" aria-labelledby="github-heading" className="py-4">
      <div className="rounded-2xl border border-[#DDD1C0] bg-[#FBF8F3] p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#DDD1C0]">
          <div className="flex items-center gap-2.5">
            <GithubIcon className="w-4 h-4 text-[#B4532A] shrink-0" />
            <h3 id="github-heading" className="text-sm sm:text-base font-semibold text-[#221D18]">
              Recent GitHub Activity
            </h3>
            {profile && !loading && (
              <span className="text-[11px] font-mono text-[#5C5147] px-2 py-0.5 rounded-md bg-[#EDE4D5] border border-[#DDD1C0]">
                {profile.public_repos} repos
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadGitHubData(true)}
              disabled={loading}
              aria-label="Refresh GitHub repositories"
              className="p-1.5 rounded-lg border border-[#DDD1C0] bg-[#F5EFE6] hover:bg-[#EDE4D5] text-[#5C5147] hover:text-[#221D18] transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <a
              href={`https://github.com/${GITHUB_USER}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EDE4D5] hover:bg-[#E5D9C6] border border-[#DDD1C0] text-[11px] font-medium text-[#221D18] transition-colors"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Loading Skeletons */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4" aria-busy="true" aria-label="Loading repositories">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="p-3 rounded-xl border border-[#DDD1C0] bg-[#F5EFE6] animate-pulse space-y-2">
                <div className="h-3.5 w-2/3 bg-[#E5D9C6] rounded" />
                <div className="h-3 w-full bg-[#EDE4D5] rounded" />
              </div>
            ))}
          </div>
        )}

        {/* Explicit Error Fallback */}
        {!loading && error && (
          <div role="status" className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#5C5147]">
            <div className="flex items-center gap-2 text-[#9E4420]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => void loadGitHubData(true)}
              className="px-2.5 py-1 rounded-lg bg-[#EDE4D5] hover:bg-[#E5D9C6] border border-[#DDD1C0] text-[#221D18] font-medium shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && repos.length === 0 && (
          <p className="pt-4 text-xs text-[#5C5147]">No public repositories found on GitHub yet.</p>
        )}

        {/* Compact Live Repositories */}
        {!loading && !error && repos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4">
            {repos.slice(0, 3).map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl border border-[#DDD1C0] hover:border-[#B4532A] bg-[#F5EFE6]/70 hover:bg-[#EDE4D5]/70 transition-all flex flex-col justify-between gap-2 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-semibold text-[#221D18] group-hover:text-[#9E4420] transition-colors truncate">
                      {repo.name}
                    </h4>
                    <ExternalLink className="w-3 h-3 text-[#7E7266] group-hover:text-[#221D18] shrink-0" />
                  </div>
                  <p className="text-[11px] text-[#5C5147] mt-1 line-clamp-1">
                    {repo.description || 'Repository source code and documentation.'}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono text-[#7E7266] pt-1.5 border-t border-[#DDD1C0]">
                  <span>{repo.language || 'Code'}</span>
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-2.5 h-2.5 text-[#9B6A2F]" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="w-2.5 h-2.5" />
                      {repo.forks_count}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
