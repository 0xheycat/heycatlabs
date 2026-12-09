'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Command, CornerDownLeft, FileText, Search, X } from 'lucide-react';
import { site } from '@/data/site';
import styles from './CommandPalette.module.css';

type PaletteItem = {
  id: string;
  group: string;
  label: string;
  hint: string;
  href: string;
  external?: boolean;
};

const staticItems: PaletteItem[] = [
  { id: 'sec-work', group: 'Navigate', label: 'Selected Work', hint: '#systems', href: '/#systems' },
  { id: 'sec-workflow', group: 'Navigate', label: 'Verification Process', hint: '#workflow', href: '/#workflow' },
  { id: 'sec-activity', group: 'Navigate', label: 'GitHub Activity', hint: '#activity', href: '/#activity' },
  { id: 'sec-connect', group: 'Navigate', label: 'Contact & Links', hint: '#connect', href: '/#connect' },
  {
    id: 'contact-form',
    group: 'Collaborate',
    label: 'Contact for work (Project inquiry form)',
    hint: site.contact.availability,
    href: site.contact.contactHref,
  },
  {
    id: 'contact-sponsor',
    group: 'Collaborate',
    label: 'Sponsor on GitHub',
    hint: 'GitHub Sponsors',
    href: site.contact.sponsorUrl,
    external: true,
  },
  { id: 'llms-txt', group: 'AI & Docs', label: 'AI Directory (/llms.txt)', hint: 'Markdown index', href: '/llms.txt' },
  ...site.systems.map((system) => ({
    id: `proj-${system.name.toLowerCase().replace(/\s+/g, '-')}`,
    group: 'Projects',
    label: system.name,
    hint: system.caseStudyHref ? 'Case study' : system.category,
    href: system.caseStudyHref ?? system.href,
    external: !system.caseStudyHref,
  })),
  ...site.systems
    .filter((system): system is typeof system & { liveHref: string; liveLabel: string } =>
      Boolean(system.liveHref && system.liveLabel),
    )
    .map((system) => ({
      id: `live-${system.name.toLowerCase().replace(/\s+/g, '-')}`,
      group: 'Live Demos & Packages',
      label: `${system.name} — ${system.liveLabel}`,
      hint: system.proofBadge,
      href: system.liveHref,
      external: true,
    })),
  ...site.profiles.map((profile) => ({
    id: `profile-${profile.label.toLowerCase()}`,
    group: 'Profiles',
    label: `${profile.label} (${profile.handle})`,
    hint: profile.detail,
    href: profile.href,
    external: true,
  })),
];

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const wasOpenRef = useRef(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return staticItems.slice(0, 12);
    }
    return staticItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === 'Escape' && open) {
        event.preventDefault();
        setOpen(false);
      } else if (event.key === 'Tab' && open && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'input, button, a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      setQuery('');
      setActiveIndex(0);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const timer = window.setTimeout(() => inputRef.current?.focus(), 10);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = prevOverflow;
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [open]);

  function activateItem(item: PaletteItem) {
    setOpen(false);
    if (item.external) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
      return;
    }
    if (item.href.startsWith('/#') || item.href === '/llms.txt') {
      window.location.assign(item.href);
      return;
    }
    router.push(item.href);
  }

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (event.key === 'Enter' && filtered[activeIndex]) {
      event.preventDefault();
      activateItem(filtered[activeIndex]);
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        onClick={() => setOpen(true)}
        aria-label="Open quick navigation (Command K)"
        title="Quick jump (⌘K)"
      >
        <Search size={14} aria-hidden="true" />
        <span className={styles.triggerText}>Jump</span>
        <kbd className={styles.kbd}>⌘K</kbd>
      </button>

      {open ? (
        <div
          className={styles.backdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setOpen(false);
            }
          }}
        >
          <div ref={panelRef} className={styles.panel}>
            <div className={styles.searchBar}>
              <Command size={15} aria-hidden="true" className={styles.searchIcon} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to project, contact form, sponsor, or /llms.txt..."
                aria-label="Search navigation commands"
                className={styles.input}
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className={styles.closeBtn}
                aria-label="Close quick navigation"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className={styles.results} role="listbox" aria-label="Navigation results">
              {filtered.length ? (
                filtered.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={index === activeIndex}
                    className={`${styles.item} ${index === activeIndex ? styles.itemActive : ''}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => activateItem(item)}
                  >
                    <div className={styles.itemMain}>
                      <span className={styles.itemGroup}>{item.group}</span>
                      <strong>{item.label}</strong>
                    </div>
                    <div className={styles.itemRight}>
                      <span className={styles.itemHint}>{item.hint}</span>
                      {item.external ? (
                        <ArrowUpRight size={14} aria-hidden="true" />
                      ) : item.href === '/llms.txt' ? (
                        <FileText size={14} aria-hidden="true" />
                      ) : (
                        <CornerDownLeft size={14} aria-hidden="true" />
                      )}
                    </div>
                  </button>
                ))
              ) : (
                <p className={styles.empty}>No matching projects or links.</p>
              )}
            </div>

            <div className={styles.footer}>
              <span>↑↓ navigate</span>
              <span>↵ open</span>
              <span>esc close</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
