'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './SectionIndicator.module.css';

gsap.registerPlugin(ScrollTrigger);

interface SectionIndicatorProps {
  triggerId: string;
  start?: string;
  end?: string;
}

export function SectionIndicator({ triggerId, start = 'top bottom', end = 'bottom top' }: SectionIndicatorProps) {
  const fillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = document.getElementById(triggerId);
    if (!section || !fillRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start,
      end,
      scrub: true,
      invalidateOnRefresh: true,
      refreshPriority: -1,
      onUpdate: (self) => {
        if (fillRef.current) {
          fillRef.current.style.width = `${self.progress * 100}%`;
        }
      },
    });

    return () => trigger.kill();
  }, [triggerId, start, end]);

  return (
    <div className={styles.indicatorWrapper} aria-hidden="true">
      <div className={styles.indicatorTrack} />
      <div ref={fillRef} className={styles.indicatorFill} />
    </div>
  );
}
