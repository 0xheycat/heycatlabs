'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import styles from './GlidePillTabs.module.css';

export type GlideTabItem<T extends string> = {
  id: T;
  label: string;
  count?: number;
};

type GlidePillTabsProps<T extends string> = {
  tabs: readonly GlideTabItem<T>[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
};

export function GlidePillTabs<T extends string>({
  tabs,
  value,
  onChange,
  ariaLabel,
}: GlidePillTabsProps<T>) {
  const trackRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const glideRef = useRef<HTMLSpanElement>(null);
  const placedRef = useRef(false);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const indicator = indicatorRef.current;
    if (!track || !indicator) return;

    const place = (animate: boolean) => {
      const selector = `[data-key="${value.replace(/"/g, '\\"')}"]`;
      const tab = track.querySelector<HTMLElement>(selector);
      if (!tab) return;
      if (!animate) indicator.style.transition = 'none';
      indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
      indicator.style.width = `${tab.offsetWidth}px`;
      indicator.dataset.visible = '';
      if (!animate) {
        void indicator.offsetWidth;
        indicator.style.transition = '';
      }

      const left = tab.offsetLeft - 20;
      const right = tab.offsetLeft + tab.offsetWidth + 20;
      if (left < track.scrollLeft) {
        track.scrollTo({ left: Math.max(0, left), behavior: animate ? 'smooth' : 'auto' });
      } else if (right > track.scrollLeft + track.clientWidth) {
        track.scrollTo({
          left: right - track.clientWidth,
          behavior: animate ? 'smooth' : 'auto',
        });
      }
    };

    place(placedRef.current);
    placedRef.current = true;

    let lastWidth = track.getBoundingClientRect().width;
    const observer = new ResizeObserver(() => {
      const width = track.getBoundingClientRect().width;
      if (Math.abs(width - lastWidth) < 0.5) return;
      lastWidth = width;
      place(false);
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [value]);

  useEffect(() => {
    const track = trackRef.current;
    const glide = glideRef.current;
    if (!track || !glide) return;

    const controller = new AbortController();
    const { signal } = controller;
    let shown = false;

    const place = (tab: HTMLElement) => {
      const bounds = track.getBoundingClientRect();
      const rect = tab.getBoundingClientRect();
      const x = rect.left - bounds.left + track.scrollLeft - track.clientLeft;
      const y = rect.top - bounds.top + track.scrollTop - track.clientTop;
      if (!shown) glide.style.transition = 'opacity 180ms ease';
      glide.style.transform = `translate(${x}px, ${y}px)`;
      glide.style.width = `${rect.width}px`;
      glide.style.height = `${rect.height}px`;
      if (!shown) {
        void glide.offsetWidth;
        glide.style.transition = '';
        shown = true;
      }
      glide.dataset.visible = '';
    };

    const hide = () => {
      shown = false;
      delete glide.dataset.visible;
    };

    for (const type of ['pointerover', 'focusin'] as const) {
      track.addEventListener(
        type,
        (event) => {
          const tab =
            event.target instanceof Element
              ? event.target.closest<HTMLElement>('[data-pill-tab]')
              : null;
          if (tab && track.contains(tab)) place(tab);
        },
        { signal },
      );
    }

    track.addEventListener('pointerleave', hide, { signal });
    track.addEventListener(
      'focusout',
      (event) => {
        const inside =
          event.relatedTarget instanceof Node && track.contains(event.relatedTarget);
        if (!inside && !track.matches(':hover')) hide();
      },
      { signal },
    );

    return () => controller.abort();
  }, []);

  return (
    <div
      className={styles.glidePillTabs}
      role="group"
      aria-label={ariaLabel}
      ref={trackRef}
    >
      <span className={styles.glidePillGlide} ref={glideRef} aria-hidden="true" />
      <span className={styles.glidePillIndicator} ref={indicatorRef} aria-hidden="true" />
      {tabs.map((tab) => {
        const selected = value === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            className={styles.glidePillTab}
            data-pill-tab=""
            data-key={tab.id}
            data-selected={selected || undefined}
            aria-pressed={selected}
            onClick={() => onChange(tab.id)}
          >
            <span>{tab.label}</span>
            {typeof tab.count === 'number' ? <small>{tab.count}</small> : null}
          </button>
        );
      })}
    </div>
  );
}
