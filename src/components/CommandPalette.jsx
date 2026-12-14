import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  personalInfo,
  socialLinks,
  projects,
  certificatesList,
} from '../data/portfolioData';

// ============================================================
// CommandPalette — Cmd/Ctrl+K launcher.
// Every navigable destination on the site (sections, projects,
// certificates, contact actions) is reachable from one search box.
// ============================================================

const Icon = ({ path, className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d={path} />
  </svg>
);

const ICONS = {
  section: 'M4 6h16M4 12h16M4 18h7',
  project: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
  certificate: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  download: 'M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  mail: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  link: 'M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14',
  copy: 'M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z',
  search: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
};

const SECTIONS = [
  { id: 'home', label: 'Home', keywords: 'top hero intro start' },
  { id: 'about', label: 'About', keywords: 'bio background who story' },
  { id: 'services', label: 'Services', keywords: 'hire freelance build rag chatbot saas mvp what i do offer' },
  { id: 'skills', label: 'Technical Skills', keywords: 'tech stack languages tools python react' },
  { id: 'process', label: 'How I Work', keywords: 'process approach method research design develop deploy' },
  { id: 'projects', label: 'Projects', keywords: 'work portfolio builds apps case studies' },
  { id: 'experience', label: 'Work Experience', keywords: 'jobs internships employment career history' },
  { id: 'education', label: 'Education', keywords: 'degree btech college cgpa cmr university study' },
  { id: 'certificates', label: 'Certifications', keywords: 'credentials courses aws oracle certificates' },
  { id: 'strengths', label: 'Strengths', keywords: 'soft skills qualities traits' },
  { id: 'contact', label: 'Contact', keywords: 'hire email reach message get in touch' },
];

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const openExternal = (url) => window.open(url, '_blank', 'noopener,noreferrer');

const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const inputRef = useRef(null);
  const listRef = useRef(null);
  const lastFocused = useRef(null);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    setActiveIndex(0);
  }, []);

  const open = useCallback(() => {
    lastFocused.current = document.activeElement;
    setIsOpen(true);
  }, []);

  // ---------- Command registry ----------
  const commands = useMemo(() => {
    const items = [];

    SECTIONS.forEach((s) => {
      items.push({
        id: `section-${s.id}`,
        group: 'Jump to',
        title: s.label,
        subtitle: 'Section',
        keywords: s.keywords,
        icon: ICONS.section,
        run: () => scrollToSection(s.id),
      });
    });

    projects.forEach((p) => {
      const target = p.links.demo || p.links.github;
      items.push({
        id: `project-${p.id}`,
        group: 'Projects',
        title: p.title,
        subtitle: p.links.demo ? 'Open live demo' : 'Open on GitHub',
        keywords: p.techTags.join(' '),
        icon: ICONS.project,
        run: () => openExternal(target),
      });
    });

    certificatesList.forEach((c) => {
      items.push({
        id: `cert-${c.file}`,
        group: 'Certifications',
        title: c.name,
        subtitle: c.issuer,
        keywords: `${c.category} ${c.date} certificate credential`,
        icon: ICONS.certificate,
        run: () => openExternal(c.file),
      });
    });

    items.push(
      {
        id: 'action-resume',
        group: 'Actions',
        title: 'Download Résumé',
        subtitle: 'PDF',
        keywords: 'cv resume download pdf hire',
        icon: ICONS.download,
        run: () => {
          const a = document.createElement('a');
          a.href = personalInfo.resumeUrl;
          a.download = '';
          document.body.appendChild(a);
          a.click();
          a.remove();
        },
      },
      {
        id: 'action-email',
        group: 'Actions',
        title: 'Email Ashwitha',
        subtitle: personalInfo.emails.primary,
        keywords: 'contact mail hire reach out message',
        icon: ICONS.mail,
        run: () => {
          window.location.href = `mailto:${personalInfo.emails.primary}`;
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        title: 'Copy Email Address',
        subtitle: personalInfo.emails.primary,
        keywords: 'clipboard copy mail address',
        icon: ICONS.copy,
        keepOpen: true,
        run: () => {
          navigator.clipboard?.writeText(personalInfo.emails.primary).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          });
        },
      },
      {
        id: 'action-github',
        group: 'Actions',
        title: 'GitHub Profile',
        subtitle: 'github.com/ashwitha2004',
        keywords: 'code repos source open source',
        icon: ICONS.link,
        run: () => openExternal(socialLinks.github),
      },
      {
        id: 'action-linkedin',
        group: 'Actions',
        title: 'LinkedIn Profile',
        subtitle: 'Connect professionally',
        keywords: 'network profile social recruiter',
        icon: ICONS.link,
        run: () => openExternal(socialLinks.linkedin),
      }
    );

    return items;
  }, []);

  // ---------- Filtering ----------
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    const terms = q.split(/\s+/);
    return commands
      .map((cmd) => {
        const haystack = `${cmd.title} ${cmd.subtitle} ${cmd.group} ${cmd.keywords}`.toLowerCase();
        if (!terms.every((t) => haystack.includes(t))) return null;
        // Title matches rank above keyword-only matches.
        const title = cmd.title.toLowerCase();
        const score = title.startsWith(q) ? 0 : title.includes(q) ? 1 : 2;
        return { cmd, score };
      })
      .filter(Boolean)
      .sort((a, b) => a.score - b.score)
      .map((r) => r.cmd);
  }, [commands, query]);

  // Group for display while keeping the flat index used by keyboard nav.
  const grouped = useMemo(() => {
    const out = [];
    results.forEach((cmd, flatIndex) => {
      let bucket = out.find((g) => g.name === cmd.group);
      if (!bucket) {
        bucket = { name: cmd.group, items: [] };
        out.push(bucket);
      }
      bucket.items.push({ cmd, flatIndex });
    });
    return out;
  }, [results]);

  const runCommand = useCallback(
    (cmd) => {
      if (!cmd) return;
      if (!cmd.keepOpen) close();
      cmd.run();
    },
    [close]
  );

  // ---------- Global hotkey ----------
  useEffect(() => {
    const onKeyDown = (e) => {
      const key = e.key?.toLowerCase();

      if ((e.metaKey || e.ctrlKey) && key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => {
          if (prev) return false;
          lastFocused.current = document.activeElement;
          return true;
        });
        return;
      }

      // "/" opens the palette, but never while the user is typing somewhere else.
      const tag = e.target?.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable;
      if (key === '/' && !isTyping && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        open();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  // ---------- Open-state side effects ----------
  useEffect(() => {
    if (!isOpen) {
      // preventScroll matters: a plain focus() scrolls the target into view,
      // which would cancel the smooth scroll a "Jump to" command just started.
      lastFocused.current?.focus?.({ preventScroll: true });
      return;
    }
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    // Focus directly rather than via rAF — rAF is paused on backgrounded tabs,
    // which would leave the palette open with nowhere to type.
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [isOpen]);

  // Keep the highlighted row in view.
  useEffect(() => {
    if (!isOpen) return;
    listRef.current
      ?.querySelector(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, isOpen]);

  const onInputKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(results[activeIndex]);
    }
  };

  return (
    <>
      {/* Persistent hint / mobile trigger */}
      <button
        type="button"
        onClick={open}
        aria-label="Open command palette"
        className="fixed bottom-5 right-5 z-[90] flex items-center gap-2 border border-paper/25 bg-ink/90 px-4 py-2.5 text-paper backdrop-blur-md transition-colors duration-300 hover:border-paper/60"
      >
        <Icon path={ICONS.search} className="w-4 h-4" />
        <span className="text-[0.72rem] font-semibold tracking-wide">Search</span>
        <kbd className="hidden sm:inline-block border border-paper/25 px-1.5 py-0.5 font-mono text-[0.6rem]">
          ⌘K
        </kbd>
      </button>

      {!isOpen ? null : (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh] pb-6"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          {/* Backdrop */}
          <div
            className="palette-backdrop absolute inset-0 bg-ink/75 backdrop-blur-sm"
            onClick={close}
          />

          {/* Panel */}
          <div className="palette-panel relative w-full max-w-xl overflow-hidden border border-rule bg-paper shadow-[0_30px_80px_rgba(20,17,15,0.35)]">
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-rule px-4">
              <Icon path={ICONS.search} className="w-5 h-5 shrink-0 text-ink-mute" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  // Reset the highlight here rather than in an effect on `query`,
                  // which would cost an extra render pass per keystroke.
                  setActiveIndex(0);
                }}
                onKeyDown={onInputKeyDown}
                placeholder="Search sections, projects, certifications…"
                aria-label="Search commands"
                className="w-full bg-transparent py-4 text-[0.95rem] text-ink placeholder-ink-mute outline-none"
              />
              <button
                type="button"
                onClick={close}
                className="shrink-0 border border-rule px-1.5 py-0.5 font-mono text-[0.6rem] text-ink-mute transition-colors hover:text-ink"
              >
                ESC
              </button>
            </div>

            {/* Results */}
            <div ref={listRef} className="max-h-[52vh] overflow-y-auto overscroll-contain py-2">
              {results.length === 0 ? (
                <p className="px-4 py-10 text-center text-sm text-ink-mute">
                  No matches for “{query}”
                </p>
              ) : (
                grouped.map((group) => (
                  <div key={group.name} className="mb-1">
                    <p className="eyebrow px-4 py-1.5 text-ink-mute">
                      {group.name}
                    </p>
                    {group.items.map(({ cmd, flatIndex }) => {
                      const isActive = flatIndex === activeIndex;
                      return (
                        <button
                          key={cmd.id}
                          type="button"
                          data-index={flatIndex}
                          onClick={() => runCommand(cmd)}
                          onMouseMove={() => setActiveIndex(flatIndex)}
                          className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors duration-100 ${
                            isActive ? 'bg-accent' : 'hover:bg-paper-alt'
                          }`}
                        >
                          <Icon
                            path={cmd.icon}
                            className={`w-4 h-4 shrink-0 ${isActive ? 'text-paper' : 'text-ink-mute'}`}
                          />
                          <span className="min-w-0 flex-1">
                            <span className={`block truncate text-sm font-semibold ${isActive ? 'text-paper' : 'text-ink'}`}>
                              {cmd.title}
                            </span>
                            <span
                              className={`block truncate text-[0.7rem] ${
                                isActive ? 'text-paper/70' : 'text-ink-mute'
                              }`}
                            >
                              {cmd.subtitle}
                            </span>
                          </span>
                          {isActive && (
                            <kbd className="hidden shrink-0 border border-paper/50 px-1.5 py-0.5 font-mono text-[0.6rem] text-paper sm:inline-block">
                              ↵
                            </kbd>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-rule bg-paper-alt px-4 py-2.5">
              <span className="text-[0.65rem] text-ink-mute">
                {copied ? (
                  <span className="text-accent font-semibold">Email copied to clipboard</span>
                ) : (
                  `${results.length} result${results.length === 1 ? '' : 's'}`
                )}
              </span>
              <span className="hidden items-center gap-3 text-[0.62rem] text-ink-mute sm:flex">
                <span className="flex items-center gap-1">
                  <kbd className="border border-rule px-1 py-0.5 font-mono">↑↓</kbd>
                  navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="border border-rule px-1 py-0.5 font-mono">↵</kbd>
                  select
                </span>
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CommandPalette;
