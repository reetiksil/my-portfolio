import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  ExternalLink,
  Folder,
  FileCode,
  Github,
  Globe,
  Eye,
  Loader2,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  BookOpen,
  Award,
  BarChart3,
  Download,
  Smartphone
} from 'lucide-react';

// ============================================================================
// LIVE GITHUB LATEST RELEASE FETCHER & DOWNLOAD BUTTON
// ============================================================================

const latestReleaseCache = new Map();

function useLatestGitHubRelease(repo) {
  const [fetchedMap, setFetchedMap] = useState({});

  useEffect(() => {
    if (!repo || latestReleaseCache.has(repo)) return;

    let cancelled = false;

    fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: { Accept: 'application/vnd.github.v3+json' }
    })
      .then((res) => {
        if (!res.ok) throw new Error('Release fetch failed');
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const assets = Array.isArray(data.assets) ? data.assets : [];
        const primaryAsset =
          assets.find((a) => /\.apk$/i.test(a.name)) ||
          assets.find((a) => /\.(ipa|zip|aab)$/i.test(a.name)) ||
          assets[0] ||
          null;

        const nextRelease = {
          loading: false,
          version: data.tag_name || data.name || 'Latest',
          downloadUrl:
            primaryAsset?.browser_download_url ||
            data.html_url ||
            `https://github.com/${repo}/releases/latest`,
          releaseUrl: data.html_url || `https://github.com/${repo}/releases/latest`,
          assetName: primaryAsset?.name || 'App Release',
          sizeBytes: primaryAsset?.size || null
        };
        latestReleaseCache.set(repo, nextRelease);
        setFetchedMap((prev) => ({ ...prev, [repo]: nextRelease }));
      })
      .catch(() => {
        if (cancelled) return;
        const fallback = {
          loading: false,
          version: 'Latest',
          downloadUrl: `https://github.com/${repo}/releases/latest`,
          releaseUrl: `https://github.com/${repo}/releases/latest`,
          assetName: 'Latest Release',
          sizeBytes: null
        };
        latestReleaseCache.set(repo, fallback);
        setFetchedMap((prev) => ({ ...prev, [repo]: fallback }));
      });

    return () => {
      cancelled = true;
    };
  }, [repo]);

  if (repo && (latestReleaseCache.get(repo) || fetchedMap[repo])) {
    return latestReleaseCache.get(repo) || fetchedMap[repo];
  }

  return {
    loading: Boolean(repo),
    version: null,
    downloadUrl: repo ? `https://github.com/${repo}/releases/latest` : null,
    releaseUrl: repo ? `https://github.com/${repo}/releases/latest` : null,
    assetName: null,
    sizeBytes: null
  };
}

export const LatestReleaseDownloadButton = ({ repo, theme, variant = 'solid' }) => {
  const release = useLatestGitHubRelease(repo);
  if (!repo) return null;

  const sizeLabel = release.sizeBytes
    ? `${(release.sizeBytes / (1024 * 1024)).toFixed(1)} MB`
    : null;
  const versionText = release.loading ? 'Fetching...' : release.version || 'Latest';
  const isSolid = variant === 'solid';

  return (
    <a
      href={release.downloadUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={
        sizeLabel
          ? `Download ${release.assetName} (${sizeLabel}) — ${versionText} from ${repo}`
          : `Download latest release (${versionText}) from ${repo}`
      }
      style={
        isSolid
          ? {
              backgroundColor: theme.accentSecondary,
              color: theme.isDark ? '#141E1B' : '#FFFFFF'
            }
          : {
              backgroundColor: theme.bgPrimary,
              borderColor: theme.border,
              color: theme.textPrimary
            }
      }
      className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1.5 hover:opacity-90 transition shadow-2xs shrink-0 ${
        isSolid ? '' : 'border'
      }`}
    >
      <Download className="w-3.5 h-3.5 shrink-0" />
      <span>Download App</span>
      <span
        style={{
          backgroundColor: isSolid ? 'rgba(255,255,255,0.22)' : theme.accentSecondarySoft,
          color: isSolid ? (theme.isDark ? '#141E1B' : '#FFFFFF') : theme.accentSecondary
        }}
        className="px-1.5 py-0.5 rounded-full font-mono text-[10px] font-bold leading-none"
      >
        {versionText}
      </span>
    </a>
  );
};

// ============================================================================
// PARTIAL LIVE SITE PREVIEW (IFRAME FOR PROJECTS WITH DEPLOYED URLS)
// ============================================================================

export const ProjectLivePreview = ({ project, theme }) => {
  if (!project.liveUrl) {
    return (
      <div
        style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
        className="rounded-2xl border p-8 text-center space-y-3"
      >
        <Globe className="w-6 h-6 mx-auto opacity-60" style={{ color: theme.accentPrimary }} />
        <div className="text-sm font-bold">No Hosted Web Demo Available</div>
        <p style={{ color: theme.textMuted }} className="text-xs max-w-md mx-auto">
          {project.shortTitle} is a {project.role.toLowerCase()}. You can inspect its source code and documentation in the Repository tab.
        </p>
      </div>
    );
  }

  return (
    <div
      style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
      className="rounded-2xl border overflow-hidden shadow-2xs"
    >
      {/* Clean Browser Bar */}
      <div
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        className="px-4 py-2.5 border-b flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: theme.accentPrimary }}
          />
          <span
            style={{ color: theme.textMuted }}
            className="font-mono text-[11px] truncate"
          >
            {project.liveUrl}
          </span>
        </div>

        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            backgroundColor: theme.accentPrimarySoft,
            color: theme.accentPrimary
          }}
          className="px-3 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 shrink-0 hover:opacity-85 transition"
        >
          <span>Open Live Site</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Partial Live View Iframe (or Launcher Card when site disallows iframe embedding) */}
      {project.iframeBlocked ? (
        <div className="relative w-full h-[380px] overflow-hidden flex items-center justify-center p-6 text-center">
          {project.screenshots?.[0]?.src && (
            <img
              src={project.screenshots[0].src}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover object-top opacity-75 pointer-events-none"
              loading="lazy"
            />
          )}
          <div
            style={{ backgroundColor: theme.isDark ? 'rgba(15, 23, 20, 0.55)' : 'rgba(249, 247, 242, 0.45)' }}
            className="absolute inset-0 backdrop-blur-[2px] pointer-events-none"
          />
          <div
            style={{
              backgroundColor: theme.surfaceElevated,
              borderColor: theme.border
            }}
            className="relative z-10 max-w-sm w-full rounded-2xl border p-6 shadow-xl space-y-3"
          >
            <div
              style={{
                backgroundColor: theme.accentPrimarySoft,
                color: theme.accentPrimary
              }}
              className="w-10 h-10 rounded-xl mx-auto flex items-center justify-center"
            >
              <Globe className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="text-sm font-bold">{project.shortTitle} Live App</div>
              <p style={{ color: theme.textMuted }} className="text-xs leading-relaxed">
                Deployed live on Vercel. Open in a full browser tab to explore reading themes, typography, and interactive controls.
              </p>
            </div>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: theme.accentPrimary,
                color: theme.isDark ? '#141E1B' : '#FFFFFF'
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold hover:opacity-90 transition shadow-2xs"
            >
              <span>Open {project.shortTitle}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      ) : (
        <div className="relative w-full h-[380px] bg-white">
          <iframe
            src={project.liveUrl}
            title={`${project.title} Live Preview`}
            className="w-full h-full border-0"
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          />
        </div>
      )}
    </div>
  );
};

// ============================================================================
// IN-PORTFOLIO GITHUB REPOSITORY EXPLORER (WITH EXECUTED MARKDOWN)
// ============================================================================

function normalizeReadmeMarkdown(raw, repoName, branch = 'main') {
  if (!raw) return '';
  const baseRaw = `https://raw.githubusercontent.com/reetiksil/${repoName}/${branch}/`;
  return raw
    // Convert HTML <img> tags to markdown images
    .replace(/<img[^>]*src=["']([^"']+)["'][^>]*alt=["']([^"']*)["'][^>]*\/?>/gi, '![$2]($1)')
    .replace(/<img[^>]*src=["']([^"']+)["'][^>]*\/?>/gi, '![]($1)')
    // Strip simple HTML layout tags used in GitHub READMEs
    .replace(/<\/?(div|center|p|br|a|span|sub|sup)[^>]*>/gi, '\n')
    // Resolve relative image URLs in markdown
    .replace(/!\[([^\]]*)\]\((?!https?:\/\/)([^)]+)\)/gi, (_, alt, rel) => {
      const cleanRel = rel.replace(/^\.?\//, '');
      return `![${alt}](${baseRaw}${cleanRel})`;
    });
}

export const ProjectRepoViewer = ({ project, theme }) => {
  const [currentPath, setCurrentPath] = useState('');
  const [files, setFiles] = useState([]);
  const [readmeContent, setReadmeContent] = useState('');
  const [selectedFile, setSelectedFile] = useState(null); // { name, path, content, htmlUrl }
  const [loading, setLoading] = useState(Boolean(project.repoName));
  const [fileLoading, setFileLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!project.repoName) return;
    let cancelled = false;

    const loadDirectory = async () => {
      setLoading(true);
      setError('');
      try {
        const apiPath = currentPath ? `/${currentPath}` : '';
        const treeRes = await fetch(
          `https://api.github.com/repos/reetiksil/${project.repoName}/contents${apiPath}`,
          { cache: 'no-store' }
        );
        if (!treeRes.ok) throw new Error('Unable to load repository contents');
        const treeData = await treeRes.json();

        let readmeText = '';
        if (!currentPath) {
          const readmeItem = Array.isArray(treeData)
            ? treeData.find((f) => f.name.toLowerCase() === 'readme.md')
            : null;
          if (readmeItem?.download_url) {
            const readmeUrl = readmeItem.sha
              ? `${readmeItem.download_url}?sha=${encodeURIComponent(readmeItem.sha)}`
              : readmeItem.download_url;
            const rRes = await fetch(readmeUrl, { cache: 'no-store' });
            if (rRes.ok) readmeText = await rRes.text();
          }
        }

        if (!cancelled) {
          const sorted = Array.isArray(treeData)
            ? [...treeData].sort((a, b) => {
                if (a.type === b.type) return a.name.localeCompare(b.name);
                return a.type === 'dir' ? -1 : 1;
              })
            : [];
          setFiles(sorted);
          if (!currentPath) {
            setReadmeContent(normalizeReadmeMarkdown(readmeText, project.repoName));
          }
        }
      } catch {
        if (!cancelled) {
          setError('Could not load live repository tree right now. Use the GitHub link to browse.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadDirectory();
    return () => {
      cancelled = true;
    };
  }, [project.repoName, currentPath]);

  const handleOpenItem = async (item) => {
    if (item.type === 'dir') {
      setSelectedFile(null);
      setCurrentPath(item.path);
      return;
    }

    if (!item.download_url || item.size > 150000) {
      window.open(item.html_url, '_blank', 'noopener,noreferrer');
      return;
    }

    setFileLoading(true);
    try {
      const res = await fetch(item.download_url);
      const text = await res.text();
      setSelectedFile({
        name: item.name,
        path: item.path,
        content: text,
        htmlUrl: item.html_url
      });
    } catch {
      window.open(item.html_url, '_blank', 'noopener,noreferrer');
    } finally {
      setFileLoading(false);
    }
  };

  const handleGoUp = () => {
    setSelectedFile(null);
    if (!currentPath) return;
    const parts = currentPath.split('/');
    parts.pop();
    setCurrentPath(parts.join('/'));
  };

  if (!project.repoName) {
    return (
      <div
        style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
        className="rounded-2xl border p-8 text-center space-y-3"
      >
        <Github className="w-6 h-6 mx-auto opacity-60" style={{ color: theme.accentPrimary }} />
        <div className="text-sm font-bold">Course Research Repository</div>
        <p style={{ color: theme.textMuted }} className="text-xs max-w-md mx-auto">
          This MCA minor project is currently maintained as local academic research. Visit my official GitHub profile for other public repositories.
        </p>
        <a
          href="https://github.com/reetiksil"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            backgroundColor: theme.accentPrimary,
            color: theme.isDark ? '#141E1B' : '#FFFFFF'
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold"
        >
          <span>View GitHub Profile</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div
      style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
      className="rounded-2xl border overflow-hidden"
    >
      {/* Repo Header & Breadcrumb */}
      <div
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex items-center gap-2 text-xs font-bold font-mono min-w-0">
          <Github className="w-4 h-4 shrink-0" style={{ color: theme.accentPrimary }} />
          <button
            type="button"
            onClick={() => {
              setSelectedFile(null);
              setCurrentPath('');
            }}
            className="hover:underline cursor-pointer truncate"
          >
            reetiksil/{project.repoName}
          </button>
          {currentPath && (
            <span style={{ color: theme.textMuted }} className="truncate font-normal">
              /{currentPath}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {currentPath && (
            <button
              type="button"
              onClick={handleGoUp}
              style={{
                backgroundColor: theme.bgPrimary,
                borderColor: theme.border,
                color: theme.textPrimary
              }}
              className="px-2.5 py-1 rounded-full border text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Up</span>
            </button>
          )}
          <a
            href={`https://github.com/reetiksil/${project.repoName}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              backgroundColor: theme.accentPrimary,
              color: theme.isDark ? '#141E1B' : '#FFFFFF'
            }}
            className="px-3.5 py-1.5 rounded-full text-[11px] font-semibold flex items-center gap-1.5 hover:opacity-90 transition"
          >
            <span>Open on GitHub</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {loading ? (
        <div className="p-8 flex items-center justify-center gap-2 text-xs" style={{ color: theme.textMuted }}>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Loading repository files...</span>
        </div>
      ) : error ? (
        <div className="p-6 text-xs" style={{ color: theme.textMuted }}>
          {error}
        </div>
      ) : (
        <div className="p-4 space-y-4">
          {/* File Tree */}
          <div
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            className="rounded-xl border divide-y max-h-56 overflow-y-auto"
          >
            {files.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => handleOpenItem(item)}
                style={{ borderColor: theme.border }}
                className="w-full text-left px-3.5 py-2 flex items-center justify-between text-xs hover:opacity-80 transition cursor-pointer"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  {item.type === 'dir' ? (
                    <Folder className="w-3.5 h-3.5 shrink-0" style={{ color: theme.accentPrimary }} />
                  ) : (
                    <FileCode className="w-3.5 h-3.5 shrink-0" style={{ color: theme.textMuted }} />
                  )}
                  <span className="font-mono truncate">{item.name}</span>
                </span>
                <span style={{ color: theme.textMuted }} className="font-mono text-[10px] shrink-0">
                  {item.type === 'dir' ? 'folder' : `${Math.max(1, Math.round(item.size / 1024))} KB`}
                </span>
              </button>
            ))}
          </div>

          {/* Selected File Code Viewer */}
          {fileLoading && (
            <div className="p-4 flex items-center gap-2 text-xs" style={{ color: theme.textMuted }}>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Loading file preview...</span>
            </div>
          )}

          {selectedFile && !fileLoading && (
            <div
              style={{ backgroundColor: theme.surface, borderColor: theme.border }}
              className="rounded-xl border overflow-hidden"
            >
              <div
                style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                className="px-3.5 py-2 border-b flex items-center justify-between gap-2 text-xs"
              >
                <span className="font-mono font-semibold truncate">{selectedFile.path}</span>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={selectedFile.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: theme.accentPrimary }}
                    className="text-[11px] font-semibold hover:underline flex items-center gap-1"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedFile(null)}
                    style={{ color: theme.textMuted }}
                    className="text-[11px] font-semibold hover:underline cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
              <pre
                style={{ color: theme.textPrimary }}
                className="p-3.5 text-[11px] font-mono overflow-x-auto max-h-72 overflow-y-auto leading-relaxed"
              >
                <code>{selectedFile.content}</code>
              </pre>
            </div>
          )}

          {/* Executed / Rendered README.md */}
          {readmeContent && !selectedFile && (
            <div
              style={{ backgroundColor: theme.surface, borderColor: theme.border }}
              className="rounded-xl border p-4 sm:p-5 space-y-3"
            >
              <div
                style={{ borderColor: theme.border }}
                className="pb-2 border-b text-[11px] font-bold uppercase tracking-wider opacity-70"
              >
                README.md
              </div>
              <div className="max-h-[420px] overflow-y-auto pr-2 text-xs sm:text-sm leading-relaxed space-y-3">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h1: ({ children }) => (
                      <h1 className="text-lg sm:text-xl font-bold pt-1 pb-1">{children}</h1>
                    ),
                    h2: ({ children }) => (
                      <h2
                        style={{ borderColor: theme.border }}
                        className="text-base sm:text-lg font-bold pt-3 pb-1 border-b"
                      >
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="text-sm sm:text-base font-bold pt-2">{children}</h3>
                    ),
                    p: ({ children }) => (
                      <p style={{ color: theme.textMuted }} className="leading-relaxed">
                        {children}
                      </p>
                    ),
                    a: ({ href, children }) => (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: theme.accentPrimary }}
                        className="underline hover:opacity-80"
                      >
                        {children}
                      </a>
                    ),
                    ul: ({ children }) => (
                      <ul style={{ color: theme.textMuted }} className="list-disc pl-5 space-y-1">
                        {children}
                      </ul>
                    ),
                    ol: ({ children }) => (
                      <ol style={{ color: theme.textMuted }} className="list-decimal pl-5 space-y-1">
                        {children}
                      </ol>
                    ),
                    blockquote: ({ children }) => (
                      <blockquote
                        style={{
                          borderColor: theme.accentPrimary,
                          backgroundColor: theme.bgPrimary,
                          color: theme.textMuted
                        }}
                        className="border-l-4 pl-3 py-1.5 rounded-r-lg italic"
                      >
                        {children}
                      </blockquote>
                    ),
                    code: ({ inline, children }) =>
                      inline ? (
                        <code
                          style={{
                            backgroundColor: theme.bgPrimary,
                            color: theme.accentPrimary
                          }}
                          className="px-1.5 py-0.5 rounded font-mono text-[11px]"
                        >
                          {children}
                        </code>
                      ) : (
                        <pre
                          style={{
                            backgroundColor: theme.bgPrimary,
                            borderColor: theme.border,
                            color: theme.textPrimary
                          }}
                          className="p-3 rounded-xl border font-mono text-[11px] overflow-x-auto"
                        >
                          <code>{children}</code>
                        </pre>
                      ),
                    table: ({ children }) => (
                      <div className="overflow-x-auto">
                        <table
                          style={{ borderColor: theme.border }}
                          className="w-full text-xs border-collapse border rounded-lg"
                        >
                          {children}
                        </table>
                      </div>
                    ),
                    th: ({ children }) => (
                      <th
                        style={{
                          backgroundColor: theme.bgPrimary,
                          borderColor: theme.border
                        }}
                        className="border px-2.5 py-1.5 text-left font-bold"
                      >
                        {children}
                      </th>
                    ),
                    td: ({ children }) => (
                      <td
                        style={{ borderColor: theme.border, color: theme.textMuted }}
                        className="border px-2.5 py-1.5"
                      >
                        {children}
                      </td>
                    ),
                    img: ({ src, alt }) => (
                      <img
                        src={src}
                        alt={alt || ''}
                        className="max-w-full h-auto rounded-xl inline-block my-1"
                        loading="lazy"
                      />
                    )
                  }}
                >
                  {readmeContent}
                </ReactMarkdown>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// STYLED MOBILE DEVICE SHOWCASE (FOR PORTRAIT MOBILE APP FLOWS)
// ============================================================================

export const ProjectMobileShowcase = ({ project, theme }) => {
  const screens = project.mobileScreens || [];
  const [activeIndex, setActiveIndex] = useState(0);

  if (screens.length === 0) return null;

  const safeIndex = activeIndex % screens.length;
  const activeScreen = screens[safeIndex];
  const nextScreen = screens[(safeIndex + 1) % screens.length];

  return (
    <div
      style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
      className="w-full rounded-2xl border overflow-hidden relative"
    >
      {/* Subtle Atmospheric Stage Backdrop */}
      <div
        style={{
          background: `radial-gradient(circle at 22% 35%, ${theme.accentTertiarySoft || theme.accentPrimarySoft}, transparent 60%), radial-gradient(circle at 82% 75%, ${theme.accentSecondarySoft}, transparent 60%)`
        }}
        className="absolute inset-0 opacity-70 pointer-events-none"
      />

      {/* Top Stage Header */}
      <div
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        className="relative z-10 px-4 py-2.5 border-b flex items-center justify-between gap-2"
      >
        <div className="flex items-center gap-2 min-w-0">
          <Smartphone className="w-3.5 h-3.5 shrink-0" style={{ color: theme.accentPrimary }} />
          <span className="text-[11px] font-bold truncate">Mobile Interface Walkthrough</span>
        </div>
        <span
          style={{
            backgroundColor: theme.bgPrimary,
            borderColor: theme.border,
            color: theme.textMuted
          }}
          className="px-2 py-0.5 rounded-full border font-mono text-[10px] shrink-0"
        >
          {safeIndex + 1} / {screens.length} Screens
        </span>
      </div>

      {/* Main Interactive Device + Flow Selector */}
      <div className="relative z-10 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
        {/* Phone Device Mockup Column */}
        <div className="sm:col-span-6 flex items-center justify-center relative py-1">
          {/* Ghosted next-screen silhouette tilted gently behind main phone */}
          {screens.length > 1 && (
            <div
              aria-hidden="true"
              className="hidden sm:block absolute w-[150px] aspect-[9/19.2] rounded-[1.5rem] border border-black/15 bg-white/80 shadow-md overflow-hidden -rotate-6 -translate-x-9 translate-y-2 opacity-40 pointer-events-none"
            >
              <img
                src={nextScreen.src}
                alt=""
                className="w-full h-full object-cover object-top"
              />
            </div>
          )}

          {/* Active Interactive Phone Bezel */}
          <div className="relative z-10 w-[178px] sm:w-[190px] rounded-[2rem] bg-[#14181D] p-[7px] shadow-xl ring-1 ring-black/20">
            <div className="aspect-[9/19.2] w-full rounded-[1.55rem] overflow-hidden bg-white relative">
              <img
                key={activeScreen.src}
                src={activeScreen.src}
                alt={activeScreen.caption || activeScreen.title}
                className="w-full h-full object-cover object-top transition-opacity duration-300"
              />
            </div>
          </div>
        </div>

        {/* Systematic Screen Flow Index Column */}
        <div className="sm:col-span-6 space-y-2">
          <div
            style={{ color: theme.textMuted }}
            className="text-[10px] font-mono uppercase tracking-wider px-1"
          >
            Select Workflow Screen
          </div>

          <div className="space-y-1.5">
            {screens.map((screen, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={screen.src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    backgroundColor: isSelected ? theme.surface : theme.bgSecondary,
                    borderColor: isSelected ? theme.accentPrimary : theme.border
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2.5 shadow-2xs hover:opacity-95"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      style={{
                        backgroundColor: isSelected
                          ? theme.accentPrimary
                          : theme.bgPrimary,
                        color: isSelected
                          ? theme.isDark
                            ? '#141E1B'
                            : '#FFFFFF'
                          : theme.textMuted
                      }}
                      className="w-5 h-5 rounded-md font-mono text-[10px] font-bold flex items-center justify-center shrink-0"
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold leading-tight truncate">
                        {screen.title}
                      </div>
                      <div
                        style={{ color: theme.textMuted }}
                        className="text-[10px] truncate"
                      >
                        {screen.tag}
                      </div>
                    </div>
                  </div>
                  <ChevronRight
                    className="w-3.5 h-3.5 shrink-0 transition-transform"
                    style={{
                      color: isSelected ? theme.accentPrimary : theme.textMuted,
                      transform: isSelected ? 'translateX(2px)' : 'none'
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Active Screen Context Footer */}
      <div
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        className="relative z-10 px-4 py-2.5 border-t flex items-center justify-between gap-2"
      >
        <span style={{ color: theme.textMuted }} className="text-[11px] font-medium truncate">
          <strong style={{ color: theme.textPrimary }}>{activeScreen.title}:</strong>{' '}
          {activeScreen.caption}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// OVERVIEW SCREENSHOT CAROUSEL (REAL SCREENSHOTS + MANUAL PLACEHOLDER)
// ============================================================================

export const ProjectScreenshotCarousel = ({ project, theme }) => {
  const [index, setIndex] = useState(0);

  if (Array.isArray(project.mobileScreens) && project.mobileScreens.length > 0) {
    return <ProjectMobileShowcase project={project} theme={theme} />;
  }

  const slides = project.screenshots || [];

  if (slides.length === 0) {
    return (
      <div
        style={{
          backgroundColor: theme.bgPrimary,
          borderColor: theme.border
        }}
        className="w-full aspect-video rounded-2xl border overflow-hidden relative flex flex-col items-center justify-center p-6 text-center"
      >
        <div
          style={{
            background: `radial-gradient(circle at 30% 30%, ${theme.accentPrimarySoft}, transparent 65%), radial-gradient(circle at 75% 75%, ${theme.accentSecondarySoft}, transparent 65%)`
          }}
          className="absolute inset-0 opacity-80 pointer-events-none"
        />
        <div className="relative z-10 space-y-2 max-w-sm">
          <div
            style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.accentPrimary }}
            className="w-11 h-11 rounded-2xl border mx-auto flex items-center justify-center shadow-2xs"
          >
            <Eye className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold">{project.title}</div>
          <div style={{ color: theme.textMuted }} className="text-[11px] font-mono">
            Screenshots can be added to this project&apos;s screenshots[] array
          </div>
        </div>
      </div>
    );
  }

  const safeIndex = index % slides.length;
  const current = slides[safeIndex];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div
      style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
      className="w-full rounded-2xl border overflow-hidden relative group"
    >
      <div
        className={`aspect-video w-full relative overflow-hidden ${
          current.contain ? 'bg-white' : 'bg-black/5'
        }`}
      >
        <img
          src={current.src}
          alt={current.caption || project.title}
          className={`w-full h-full transition-opacity duration-300 ${
            current.contain ? 'object-contain p-2 sm:p-3' : 'object-cover object-top'
          }`}
          loading="lazy"
        />

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous screenshot"
              style={{
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.border,
                color: theme.textPrimary
              }}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border shadow-md flex items-center justify-center opacity-85 hover:opacity-100 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next screenshot"
              style={{
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.border,
                color: theme.textPrimary
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border shadow-md flex items-center justify-center opacity-85 hover:opacity-100 transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Caption & Dot Indicators */}
      <div
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        className="px-4 py-2.5 border-t flex items-center justify-between gap-3"
      >
        <span style={{ color: theme.textMuted }} className="text-[11px] font-medium truncate">
          {current.caption || `${project.shortTitle} (${safeIndex + 1}/${slides.length})`}
        </span>

        {slides.length > 1 && (
          <div className="flex items-center gap-1.5 shrink-0">
            {slides.map((s, idx) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`View screenshot ${idx + 1}`}
                style={{
                  backgroundColor:
                    idx === safeIndex ? theme.accentPrimary : theme.border
                }}
                className="w-2 h-2 rounded-full transition-all cursor-pointer"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// SYSTEMATIC MODEL COMPARISON TABLE (ML EXPERIMENTS)
// ============================================================================

export const ProjectComparisonTable = ({ comparison, theme }) => {
  if (!comparison || !Array.isArray(comparison.rows) || comparison.rows.length === 0) {
    return null;
  }

  const maxValF1 = Math.max(...comparison.rows.map((r) => r.valMacroF1));
  const maxValBal = Math.max(...comparison.rows.map((r) => r.valBalancedAcc));
  const maxTestF1 = Math.max(...comparison.rows.map((r) => r.testMacroF1));

  const fmt = (num) => Number(num).toFixed(4);

  return (
    <div
      style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
      className="rounded-2xl border overflow-hidden shadow-2xs"
    >
      {/* Header Bar */}
      <div
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2.5">
          <div
            style={{
              backgroundColor: theme.accentSecondarySoft,
              color: theme.accentSecondary
            }}
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
          >
            <BarChart3 className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold leading-tight">
              {comparison.title || 'Classifier & Ensemble Comparison'}
            </h4>
            {comparison.subtitle && (
              <p style={{ color: theme.textMuted }} className="text-[11px]">
                {comparison.subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
          <span
            style={{
              backgroundColor: theme.accentPrimarySoft,
              color: theme.accentPrimary
            }}
            className="px-2.5 py-1 rounded-full font-bold inline-flex items-center gap-1"
          >
            <Award className="w-3 h-3" />
            Best Test F1: {fmt(maxTestF1)} (Ensemble)
          </span>
          <span
            style={{
              backgroundColor: theme.bgPrimary,
              borderColor: theme.border,
              color: theme.textMuted
            }}
            className="px-2.5 py-1 rounded-full border font-semibold"
          >
            Best Val F1: {fmt(maxValF1)}
          </span>
        </div>
      </div>

      {/* Systematic Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr
              style={{
                backgroundColor: theme.surface,
                borderColor: theme.border,
                color: theme.textMuted
              }}
              className="border-b text-[10px] font-mono uppercase tracking-wider"
            >
              <th className="py-2.5 pl-4 pr-2 font-semibold w-10">#</th>
              <th className="py-2.5 px-3 font-semibold">candidate</th>
              <th className="py-2.5 px-3 font-semibold text-right">val_macro_f1</th>
              <th className="py-2.5 px-3 font-semibold text-right">val_balanced_acc</th>
              <th className="py-2.5 pl-3 pr-4 font-semibold text-right">test_macro_f1</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: theme.border }}>
            {comparison.rows.map((row, idx) => {
              const isBestTest = row.testMacroF1 === maxTestF1;
              const isBestValF1 = row.valMacroF1 === maxValF1;
              const isBestValBal = row.valBalancedAcc === maxValBal;
              const isTopRow = isBestTest || isBestValF1;

              return (
                <tr
                  key={row.candidate}
                  style={{
                    borderColor: theme.border,
                    backgroundColor: isBestTest
                      ? theme.accentPrimarySoft
                      : isBestValF1
                      ? theme.accentSecondarySoft
                      : 'transparent'
                  }}
                  className="transition-colors"
                >
                  <td
                    style={{ color: theme.textMuted }}
                    className="py-2.5 pl-4 pr-2 font-mono text-[11px] tabular-nums"
                  >
                    {idx}
                  </td>
                  <td className="py-2.5 px-3 font-medium whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span
                        className={isTopRow ? 'font-bold' : 'font-medium'}
                        style={{ color: theme.textPrimary }}
                      >
                        {row.candidate}
                      </span>
                      {isBestTest && (
                        <span
                          style={{
                            backgroundColor: theme.surface,
                            borderColor: theme.border,
                            color: theme.accentPrimary
                          }}
                          className="px-1.5 py-0.5 rounded-md border text-[9px] font-mono font-bold uppercase"
                        >
                          Best Test
                        </span>
                      )}
                      {isBestValF1 && (
                        <span
                          style={{
                            backgroundColor: theme.surface,
                            borderColor: theme.border,
                            color: theme.accentSecondary
                          }}
                          className="px-1.5 py-0.5 rounded-md border text-[9px] font-mono font-bold uppercase"
                        >
                          Best Val
                        </span>
                      )}
                    </div>
                  </td>
                  <td
                    className={`py-2.5 px-3 text-right font-mono tabular-nums ${
                      isBestValF1 ? 'font-bold' : ''
                    }`}
                    style={{
                      color: isBestValF1 ? theme.accentSecondary : theme.textPrimary
                    }}
                  >
                    {fmt(row.valMacroF1)}
                  </td>
                  <td
                    className={`py-2.5 px-3 text-right font-mono tabular-nums ${
                      isBestValBal ? 'font-bold' : ''
                    }`}
                    style={{
                      color: isBestValBal ? theme.accentPrimary : theme.textMuted
                    }}
                  >
                    {fmt(row.valBalancedAcc)}
                  </td>
                  <td
                    className={`py-2.5 pl-3 pr-4 text-right font-mono tabular-nums ${
                      isBestTest ? 'font-bold' : ''
                    }`}
                    style={{
                      color: isBestTest ? theme.accentPrimary : theme.textPrimary
                    }}
                  >
                    {fmt(row.testMacroF1)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ============================================================================
// KAGGLE NOTEBOOKS VIEWER (FOR ML / RESEARCH PROJECTS WITHOUT GITHUB REPO)
// ============================================================================

export const ProjectKaggleViewer = ({ project, theme }) => {
  const notebooks = project.kaggleNotebooks || [];

  return (
    <div
      style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
      className="rounded-2xl border overflow-hidden shadow-2xs p-4 sm:p-5 space-y-4"
    >
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            style={{
              backgroundColor: theme.accentSecondarySoft,
              color: theme.accentSecondary
            }}
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          >
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs sm:text-sm font-bold leading-snug">
              Kaggle Notebooks &amp; Reproducible Pipelines
            </div>
            <div style={{ color: theme.textMuted }} className="text-[11px] font-mono">
              {notebooks.length} notebooks published on kaggle.com/code/reetiksil
            </div>
          </div>
        </div>
      </div>

      {/* Notebook Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {notebooks.map((nb) => (
          <div
            key={nb.href}
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            className="rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{
                    backgroundColor: theme.accentSecondarySoft,
                    color: theme.accentSecondary
                  }}
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider"
                >
                  {nb.stage}
                </span>
                {nb.metric && (
                  <span
                    style={{
                      backgroundColor: theme.bgPrimary,
                      borderColor: theme.border,
                      color: theme.accentPrimary
                    }}
                    className="px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-bold"
                  >
                    {nb.metric}
                  </span>
                )}
              </div>

              <h5 className="text-sm sm:text-base font-bold leading-snug">
                {nb.title}
              </h5>

              <p style={{ color: theme.textMuted }} className="text-xs leading-relaxed">
                {nb.description}
              </p>
            </div>

            <div
              style={{ borderColor: theme.border }}
              className="pt-3 border-t flex items-center justify-between gap-2"
            >
              <span
                style={{ color: theme.textMuted }}
                className="text-[10px] font-mono truncate"
              >
                {nb.slug}
              </span>
              <a
                href={nb.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: theme.accentPrimary,
                  color: theme.isDark ? '#141E1B' : '#FFFFFF'
                }}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 hover:opacity-90 transition shadow-2xs"
              >
                <span>Open Notebook</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Also surface the benchmark table inside the Kaggle Notebooks tab for convenience */}
      {project.comparisonTable && (
        <ProjectComparisonTable comparison={project.comparisonTable} theme={theme} />
      )}
    </div>
  );
};
