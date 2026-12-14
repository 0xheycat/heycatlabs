'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import styles from './HoverGlideGrid.module.css';

type HoverGlideGridProps = {
  className?: string;
  role?: string;
  ariaLabel?: string;
  children: ReactNode;
};

export function HoverGlideGrid({
  className,
  role,
  ariaLabel,
  children,
}: HoverGlideGridProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLSpanElement>(null);
  const glideRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const layer = layerRef.current;
    const glide = glideRef.current;
    if (!host || !layer || !glide) return;

    const controller = new AbortController();
    const { signal } = controller;
    let active = -1;
    let shown = false;

    const getTiles = () => Array.from(host.querySelectorAll<HTMLElement>('[data-glide-card]'));

    const drawMask = () => {
      const tiles = getTiles();
      const bounds = host.getBoundingClientRect();
      const width = host.clientWidth;
      const height = host.clientHeight;
      const shapes = tiles
        .map((tile) => {
          const rect = tile.getBoundingClientRect();
          const x = rect.left - bounds.left - host.clientLeft;
          const y = rect.top - bounds.top - host.clientTop;
          const radius = parseFloat(getComputedStyle(tile).borderTopLeftRadius) || 0;
          return `<rect x="${x}" y="${y}" width="${rect.width}" height="${rect.height}" rx="${radius}"/>`;
        })
        .join('');
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${shapes}</svg>`;
      const image = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
      layer.style.width = `${width}px`;
      layer.style.height = `${height}px`;
      layer.style.setProperty('mask-image', image);
      layer.style.setProperty('-webkit-mask-image', image);
    };

    const place = () => {
      const tiles = getTiles();
      const tile = tiles[active];
      if (!tile) return;
      const bounds = host.getBoundingClientRect();
      const rect = tile.getBoundingClientRect();
      const x = rect.left - bounds.left - host.clientLeft;
      const y = rect.top - bounds.top - host.clientTop;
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
      active = -1;
      delete glide.dataset.visible;
    };

    for (const type of ['pointerover', 'focusin'] as const) {
      host.addEventListener(
        type,
        (event) => {
          const tile =
            event.target instanceof Element
              ? event.target.closest<HTMLElement>('[data-glide-card]')
              : null;
          const tiles = getTiles();
          const index = tile ? tiles.indexOf(tile) : -1;
          if (index < 0) return;
          if (!shown || index !== active) drawMask();
          active = index;
          place();
        },
        { signal },
      );
    }

    host.addEventListener('pointerleave', hide, { signal });
    host.addEventListener(
      'focusout',
      (event) => {
        const inside =
          event.relatedTarget instanceof Node && host.contains(event.relatedTarget);
        if (!inside && !host.matches(':hover')) hide();
      },
      { signal },
    );

    host.addEventListener(
      'animationend',
      () => {
        if (!shown) return;
        drawMask();
        place();
      },
      { signal },
    );

    const reflow = new ResizeObserver(() => {
      if (!shown) return;
      drawMask();
      place();
    });
    reflow.observe(host);

    const mutation = new MutationObserver(() => {
      hide();
    });
    mutation.observe(host, { childList: true });

    return () => {
      controller.abort();
      reflow.disconnect();
      mutation.disconnect();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      role={role}
      aria-label={ariaLabel}
      className={`${styles.gridHost}${className ? ` ${className}` : ''}`}
    >
      <span className={styles.glideLayer} ref={layerRef} aria-hidden="true">
        <span className={styles.glideHighlight} ref={glideRef} />
      </span>
      {children}
    </div>
  );
}
