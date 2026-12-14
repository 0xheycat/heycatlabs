'use client';

import Link from 'next/link';
import { useEffect, useRef, type ReactNode } from 'react';
import styles from './CursorEdgeGlowLink.module.css';

const FREQUENCY = 3.4;
const DAMPING = 0.78;
const GLOW_RISE = 0.5;
const EDGE_SATURATION = 0.35;
const EDGE_BRIGHTNESS = 0.08;
const HUE_SHIFT = -4;

type CursorEdgeGlowLinkProps = {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
};

export function CursorEdgeGlowLink({
  href,
  children,
  icon,
  className,
}: CursorEdgeGlowLinkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const lightTrackRef = useRef<HTMLSpanElement>(null);
  const rightGlowRef = useRef<HTMLSpanElement>(null);
  const leftGlowRef = useRef<HTMLSpanElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const link = linkRef.current;
    const lightTrack = lightTrackRef.current;
    const rightGlow = rightGlowRef.current;
    const leftGlow = leftGlowRef.current;
    if (!container || !link || !lightTrack || !rightGlow || !leftGlow) return;

    let bound = container.getBoundingClientRect().width / 2 + 10;
    let x = bound;
    let velocity = 0;
    let target = bound;
    let inside = false;
    let last = 0;

    const measure = () => {
      bound = container.getBoundingClientRect().width / 2 + 10;
    };

    const paint = () => {
      lightTrack.style.setProperty('--light-x', `${x.toFixed(2)}px`);
      const normalized = Math.max(-1, Math.min(1, x / bound));
      const magnitude = Math.abs(normalized);
      const intensity = inside ? Math.pow(magnitude, GLOW_RISE) : 0;
      const colorTuning = `hue-rotate(${HUE_SHIFT}deg) saturate(${(1 + EDGE_SATURATION * magnitude).toFixed(3)}) brightness(${(1 + EDGE_BRIGHTNESS * magnitude).toFixed(3)})`;

      rightGlow.style.opacity = (normalized > 0 ? intensity : 0).toFixed(3);
      leftGlow.style.opacity = (normalized < 0 ? intensity : 0).toFixed(3);
      rightGlow.style.filter = colorTuning;
      leftGlow.style.filter = colorTuning;
    };

    measure();
    paint();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(container);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => resizeObserver.disconnect();
    }

    const frame = (now = performance.now()) => {
      const delta = Math.min((now - last) / 1000, 0.032);
      last = now;
      const angularFrequency = 2 * Math.PI * FREQUENCY;
      velocity +=
        (angularFrequency * angularFrequency * (target - x) -
          2 * DAMPING * angularFrequency * velocity) *
        delta;
      x += velocity * delta;
      paint();

      if (inside || Math.abs(target - x) > 0.15 || Math.abs(velocity) > 0.6) {
        animationFrameRef.current = requestAnimationFrame(frame);
      } else {
        animationFrameRef.current = null;
        x = target;
        velocity = 0;
        paint();
      }
    };

    const kick = () => {
      if (animationFrameRef.current === null) {
        last = performance.now();
        animationFrameRef.current = requestAnimationFrame(frame);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = container.getBoundingClientRect();
      inside = true;
      target = Math.max(-bound, Math.min(bound, event.clientX - (bounds.left + bounds.width / 2)));
      kick();
    };

    const handlePointerLeave = () => {
      inside = false;
      target = bound;
      kick();
    };

    const handleFocus = () => {
      inside = true;
      target = 0;
      kick();
    };

    const handleBlur = () => {
      inside = false;
      target = bound;
      kick();
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);
    link.addEventListener('focus', handleFocus);
    link.addEventListener('blur', handleBlur);

    return () => {
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      link.removeEventListener('focus', handleFocus);
      link.removeEventListener('blur', handleBlur);
      if (animationFrameRef.current !== null) cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  const inner = (
    <>
      <span ref={lightTrackRef} className={styles.edgeLightTrack} aria-hidden="true">
        <span className={styles.edgeLightCore} />
        <span className={styles.edgeLightBloom} />
      </span>
      <span className={styles.edgeLightLabel}>
        {children}
        {icon}
      </span>
    </>
  );

  return (
    <div
      ref={containerRef}
      className={`${styles.edgeLightWrapper}${className ? ` ${className}` : ''}`}
    >
      <span ref={rightGlowRef} className={styles.edgeLightGlow} aria-hidden="true">
        <span className={styles.edgeLightOuterGlow} />
        <span className={styles.edgeLightInnerGlow} />
        <span className={styles.edgeLightRim} />
      </span>
      <span
        ref={leftGlowRef}
        className={`${styles.edgeLightGlow} ${styles.edgeLightGlowMirrored}`}
        aria-hidden="true"
      >
        <span className={styles.edgeLightOuterGlow} />
        <span className={styles.edgeLightInnerGlow} />
        <span className={styles.edgeLightRim} />
      </span>
      {href.startsWith('/') ? (
        <Link ref={linkRef} href={href} className={styles.edgeLightControl}>
          {inner}
        </Link>
      ) : (
        <a ref={linkRef} href={href} className={styles.edgeLightControl}>
          {inner}
        </a>
      )}
    </div>
  );
}
