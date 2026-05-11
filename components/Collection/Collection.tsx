'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Collection.module.css';

gsap.registerPlugin(ScrollTrigger);

type CardKey = 'graphite' | 'navy' | 'oxblood';

export function Collection() {
  const graphiteCellRef = useRef<HTMLDivElement | null>(null);
  const navyCellRef = useRef<HTMLDivElement | null>(null);
  const oxbloodCellRef = useRef<HTMLDivElement | null>(null);

  const rafRefs = useRef<Record<CardKey, number | null>>({
    graphite: null,
    navy: null,
    oxblood: null,
  });
  const targetRef = useRef<Record<CardKey, { x: number; y: number }>>({
    graphite: { x: -95, y: 150 },
    navy: { x: -95, y: 150 },
    oxblood: { x: -95, y: 150 },
  });
  const currentRef = useRef<Record<CardKey, { x: number; y: number }>>({
    graphite: { x: -95, y: 150 },
    navy: { x: -95, y: 150 },
    oxblood: { x: -95, y: 150 },
  });
  const collectionSectionRef = useRef<HTMLElement | null>(null);
  const defaultRef = useRef<Record<CardKey, { x: number; y: number }>>({
    graphite: { x: -95, y: 150 },
    navy: { x: -95, y: 150 },
    oxblood: { x: -95, y: 150 },
  });

  const getCell = (key: CardKey) => {
    if (key === 'graphite') return graphiteCellRef.current;
    if (key === 'navy') return navyCellRef.current;
    return oxbloodCellRef.current;
  };

  const updateDefault = (key: CardKey) => {
    const cell = getCell(key);
    if (!cell) return;

    const rect = cell.getBoundingClientRect();
    const baseBottomY = rect.height - 210;
    const centerX = (rect.width - 360) / 2;
    const topRightX = rect.width - 170;
    const topY = -140;

    if (key === 'navy') {
      defaultRef.current[key] = { x: centerX + 45, y: baseBottomY + 35 };
    } else if (key === 'oxblood') {
      defaultRef.current[key] = { x: topRightX, y: topY };
    } else {
      defaultRef.current[key] = { x: -95, y: baseBottomY };
    }

    targetRef.current[key] = { ...defaultRef.current[key] };
    currentRef.current[key] = { ...defaultRef.current[key] };
    cell.style.setProperty('--blob-x', `${defaultRef.current[key].x}px`);
    cell.style.setProperty('--blob-y', `${defaultRef.current[key].y}px`);
  };

  useEffect(() => {
    const updateAllDefaults = () => {
      updateDefault('graphite');
      updateDefault('navy');
      updateDefault('oxblood');
    };

    updateAllDefaults();
    window.addEventListener('resize', updateAllDefaults);

    return () => {
      window.removeEventListener('resize', updateAllDefaults);
      (Object.keys(rafRefs.current) as CardKey[]).forEach((key) => {
        const rafId = rafRefs.current[key];
        if (rafId) cancelAnimationFrame(rafId);
      });
    };
  }, []);

  useEffect(() => {
    if (!collectionSectionRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: collectionSectionRef.current,
      pin: true,
      pinSpacing: false,
      start: 'top top',
      end: '+=380',
      invalidateOnRefresh: true,
      refreshPriority: -1,
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const animateBlob = (key: CardKey) => {
    const cell = getCell(key);
    if (!cell) return;

    const lerp = 0.02;
    currentRef.current[key].x += (targetRef.current[key].x - currentRef.current[key].x) * lerp;
    currentRef.current[key].y += (targetRef.current[key].y - currentRef.current[key].y) * lerp;

    cell.style.setProperty('--blob-x', `${currentRef.current[key].x}px`);
    cell.style.setProperty('--blob-y', `${currentRef.current[key].y}px`);

    rafRefs.current[key] = requestAnimationFrame(() => animateBlob(key));
  };

  const startAnimation = (key: CardKey) => {
    if (rafRefs.current[key]) return;
    rafRefs.current[key] = requestAnimationFrame(() => animateBlob(key));
  };

  const handleMouseMove = (key: CardKey, event: React.MouseEvent<HTMLDivElement>) => {
    const cell = getCell(key);
    if (!cell) return;

    const rect = cell.getBoundingClientRect();
    const blobWidth = 360;
    const blobHeight = 330;
    const minX = -140;
    const minY = -140;
    const maxX = rect.width - 220;
    const maxY = rect.height - 180;

    const nextX = event.clientX - rect.left - blobWidth / 2;
    const nextY = event.clientY - rect.top - blobHeight / 2;

    targetRef.current[key].x = Math.min(maxX, Math.max(minX, nextX));
    targetRef.current[key].y = Math.min(maxY, Math.max(minY, nextY));
  };

  const handleMouseLeave = (key: CardKey) => {
    targetRef.current[key] = { ...defaultRef.current[key] };
  };

  return (
    <section id="collection-section" ref={collectionSectionRef} className={styles.collection}>
      <div className={styles.collectionContent}>
        <h2 className={styles.collectionTitle}>COLLECTION</h2>
      </div>
      <div className={styles.logoBar}>
        <div
          ref={graphiteCellRef}
          className={`${styles.logoBarCell} ${styles.logoBarCellGraphite}`}
          onMouseEnter={() => startAnimation('graphite')}
          onMouseMove={(event) => handleMouseMove('graphite', event)}
          onMouseLeave={() => handleMouseLeave('graphite')}
        >
          <div className={styles.cardAtmosphere} aria-hidden="true">
            <div className={`${styles.blurShape} ${styles.blurShapeA} ${styles.blurShapeGraphite}`} />
          </div>
          <div className={styles.logoBarFirstContent}>
            <div aria-hidden="true" className={styles.logoBarImageGraphite} />
            <p className={`${styles.logoBarCaption} ${styles.logoBarCaptionGraphite}`}>GRAPHITE</p>
          </div>
        </div>
        <div
          ref={navyCellRef}
          className={`${styles.logoBarCell} ${styles.logoBarCellNavy}`}
          onMouseEnter={() => startAnimation('navy')}
          onMouseMove={(event) => handleMouseMove('navy', event)}
          onMouseLeave={() => handleMouseLeave('navy')}
        >
          <div className={styles.cardAtmosphere} aria-hidden="true">
            <div className={`${styles.blurShape} ${styles.blurShapeA} ${styles.blurShapeNavy}`} />
          </div>
          <div className={styles.logoBarFirstContent}>
            <div aria-hidden="true" className={styles.logoBarImageNavy} />
            <p className={`${styles.logoBarCaption} ${styles.logoBarCaptionNavy}`}>NAVY</p>
          </div>
        </div>
        <div
          ref={oxbloodCellRef}
          className={`${styles.logoBarCell} ${styles.logoBarCellOxblood}`}
          onMouseEnter={() => startAnimation('oxblood')}
          onMouseMove={(event) => handleMouseMove('oxblood', event)}
          onMouseLeave={() => handleMouseLeave('oxblood')}
        >
          <div className={styles.cardAtmosphere} aria-hidden="true">
            <div className={`${styles.blurShape} ${styles.blurShapeA} ${styles.blurShapeOxblood}`} />
          </div>
          <div className={styles.logoBarFirstContent}>
            <div aria-hidden="true" className={styles.logoBarImageOxblood} />
            <p className={`${styles.logoBarCaption} ${styles.logoBarCaptionOxblood}`}>OXBLOOD</p>
          </div>
        </div>
      </div>
      <div className={styles.collectionFooterText}>
        <p>Three essential tones.<br />One everyday system.</p>
      </div>
    </section>
  );
}
