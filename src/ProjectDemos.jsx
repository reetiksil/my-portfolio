import { useState, useEffect } from 'react';
import {
  ExternalLink,
  Folder,
  FileCode,
  Github,
  Globe,
  Eye,
  Loader2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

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

      {/* Partial Live View Iframe */}
      <div className="relative w-full h-[380px] bg-white">
        <iframe
          src={project.liveUrl}
          title={`${project.title} Live Preview`}
          className="w-full h-full border-0"
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      </div>
    </div>
  );
};

// ============================================================================
// IN-PORTFOLIO GITHUB REPOSITORY EXPLORER
// ============================================================================

export const ProjectRepoViewer = ({ project, theme }) => {
  const [files, setFiles] = useState([]);
  const [readmePreview, setReadmePreview] = useState('');
  const [loading, setLoading] = useState(Boolean(project.repoName));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!project.repoName) return;
    let cancelled = false;

    const loadRepo = async () => {
      try {
        const [treeRes, readmeRes] = await Promise.all([
          fetch(`https://api.github.com/repos/reetiksil/${project.repoName}/contents`),
          fetch(`https://raw.githubusercontent.com/reetiksil/${project.repoName}/main/README.md`)
        ]);

        if (!treeRes.ok) throw new Error('Unable to load repository contents');
        const treeData = await treeRes.json();

        let readmeText = '';
        if (readmeRes.ok) {
          readmeText = await readmeRes.text();
        }

        if (!cancelled) {
          const sorted = Array.isArray(treeData)
            ? [...treeData].sort((a, b) => {
                if (a.type === b.type) return a.name.localeCompare(b.name);
                return a.type === 'dir' ? -1 : 1;
              })
            : [];
          setFiles(sorted);
          setReadmePreview(readmeText.slice(0, 900));
        }
      } catch {
        if (!cancelled) {
          setError('Could not load live repository tree right now. Use the GitHub link to browse.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadRepo();
    return () => {
      cancelled = true;
    };
  }, [project.repoName]);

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
      className="rounded-2xl border overflow-hidden space-y-0"
    >
      {/* Repo Header */}
      <div
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex items-center gap-2 text-xs font-bold font-mono">
          <Github className="w-4 h-4" style={{ color: theme.accentPrimary }} />
          <span>reetiksil/{project.repoName}</span>
        </div>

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
              <a
                key={item.path}
                href={item.html_url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ borderColor: theme.border }}
                className="px-3.5 py-2 flex items-center justify-between text-xs hover:opacity-80 transition"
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
                  {item.type === 'dir' ? 'dir' : `${Math.max(1, Math.round(item.size / 1024))} KB`}
                </span>
              </a>
            ))}
          </div>

          {/* README Excerpt */}
          {readmePreview && (
            <div
              style={{ backgroundColor: theme.surface, borderColor: theme.border }}
              className="rounded-xl border p-3.5 space-y-1.5"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider opacity-70">
                README.md Preview
              </div>
              <pre
                style={{ color: theme.textMuted }}
                className="text-[11px] font-mono whitespace-pre-wrap break-words max-h-40 overflow-y-auto leading-relaxed"
              >
                {readmePreview}
                {readmePreview.length >= 900 ? '\n...' : ''}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// OVERVIEW SCREENSHOT CAROUSEL (REAL SCREENSHOTS + MANUAL PLACEHOLDER)
// ============================================================================

export const ProjectScreenshotCarousel = ({ project, theme }) => {
  const slides = project.screenshots || [];
  const [index, setIndex] = useState(0);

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
      <div className="aspect-video w-full relative overflow-hidden bg-black/5">
        <img
          src={current.src}
          alt={current.caption || project.title}
          className="w-full h-full object-cover object-top transition-opacity duration-300"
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
