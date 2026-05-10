'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './About.module.css';

const UW_IMAGES = ['/UW/1.png', '/UW/2.png', '/UW/3.png', '/UW/4.png'];

export function About() {
  const aboutSectionRef = useRef<HTMLDivElement>(null);
  const aboutBarRef = useRef<HTMLDivElement>(null);
  const uwContentRef = useRef<HTMLDivElement>(null);
  const uwImagesRef = useRef<HTMLImageElement[]>([]);
  const uwTextCardsRef = useRef<HTMLDivElement[]>([]);
  const uwLineRef = useRef<SVGLineElement | null>(null);
  const uwDotRef = useRef<SVGCircleElement | null>(null);
  const uwLineSecondaryRef = useRef<SVGLineElement | null>(null);
  const uwDotSecondaryRef = useRef<SVGCircleElement | null>(null);
  const uwLineTertiaryRef = useRef<SVGLineElement | null>(null);
  const uwDotTertiaryRef = useRef<SVGCircleElement | null>(null);
  const uwLineQuaternaryRef = useRef<SVGLineElement | null>(null);
  const uwDotQuaternaryRef = useRef<SVGCircleElement | null>(null);
  const uwLineQuinaryRef = useRef<SVGLineElement | null>(null);
  const uwDotQuinaryRef = useRef<SVGCircleElement | null>(null);
  const uwLineSenaryRef = useRef<SVGLineElement | null>(null);
  const uwDotSenaryRef = useRef<SVGCircleElement | null>(null);
  const indicatorFillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const aboutBar = aboutBarRef.current;
    if (!aboutBar) return;

    const items = Array.from(
      aboutBar.querySelectorAll<HTMLDivElement>(`.${styles.aboutLogoItem}`)
    );
    if (!items.length) return;

    const itemWidth = 156;
    const step = 190;
    const totalWidth = items.length * step;
    const positions = items.map((_, index) => index * step);
    let prevTime = performance.now();
    let rafId = 0;

    const animate = (time: number) => {
      const delta = (time - prevTime) / 1000;
      prevTime = time;
      const speed = 20; // px per second

      items.forEach((item, index) => {
        positions[index] -= speed * delta;
        if (positions[index] < -itemWidth) {
          positions[index] += totalWidth;
        }
        item.style.left = `${positions[index]}px`;
      });

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (!uwContentRef.current || !uwImagesRef.current.length || !uwTextCardsRef.current.length) return;

    gsap.registerPlugin(ScrollTrigger);
    const images = uwImagesRef.current;
    const textCards = uwTextCardsRef.current;
    const line = uwLineRef.current;
    const dot = uwDotRef.current;
    const lineSecondary = uwLineSecondaryRef.current;
    const dotSecondary = uwDotSecondaryRef.current;
    const lineTertiary = uwLineTertiaryRef.current;
    const dotTertiary = uwDotTertiaryRef.current;
    const lineQuaternary = uwLineQuaternaryRef.current;
    const dotQuaternary = uwDotQuaternaryRef.current;
    const lineQuinary = uwLineQuinaryRef.current;
    const dotQuinary = uwDotQuinaryRef.current;
    const lineSenary = uwLineSenaryRef.current;
    const dotSenary = uwDotSenaryRef.current;
    gsap.set(images, { opacity: 0 });
    gsap.set(images[0], { opacity: 1 });
    gsap.set(textCards, { opacity: 0 });
    if (dot) {
      gsap.set(dot, { opacity: 0, scale: 0, transformOrigin: 'center center' });
    }
    if (dotSecondary) {
      gsap.set(dotSecondary, { opacity: 0, scale: 0, transformOrigin: 'center center' });
    }
    if (dotTertiary) {
      gsap.set(dotTertiary, { opacity: 0, scale: 0, transformOrigin: 'center center' });
    }
    if (dotQuaternary) {
      gsap.set(dotQuaternary, { opacity: 0, scale: 0, transformOrigin: 'center center' });
    }
    if (dotQuinary) {
      gsap.set(dotQuinary, { opacity: 0, scale: 0, transformOrigin: 'center center' });
    }
    if (dotSenary) {
      gsap.set(dotSenary, { opacity: 0, scale: 0, transformOrigin: 'center center' });
    }

    if (line) {
      const length = line.getTotalLength();
      gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
    }
    if (lineSecondary) {
      const length = lineSecondary.getTotalLength();
      gsap.set(lineSecondary, { strokeDasharray: length, strokeDashoffset: length });
    }
    if (lineTertiary) {
      const length = lineTertiary.getTotalLength();
      gsap.set(lineTertiary, { strokeDasharray: length, strokeDashoffset: length });
    }
    if (lineQuaternary) {
      const length = lineQuaternary.getTotalLength();
      gsap.set(lineQuaternary, { strokeDasharray: length, strokeDashoffset: length });
    }
    if (lineQuinary) {
      const length = lineQuinary.getTotalLength();
      gsap.set(lineQuinary, { strokeDasharray: length, strokeDashoffset: length });
    }
    if (lineSenary) {
      const length = lineSenary.getTotalLength();
      gsap.set(lineSenary, { strokeDasharray: length, strokeDashoffset: length });
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: aboutSectionRef.current,
        pin: true,
        start: 'top top',
        end: '+=6000',
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: -1,
        onUpdate: (self) => {
          if (indicatorFillRef.current) {
            indicatorFillRef.current.style.width = `${self.progress * 100}%`;
          }
        },
      },
    });

    ScrollTrigger.refresh();

    tl.to(textCards[0], { opacity: 1, duration: 0.3, ease: 'none' }, 0)
      .to(uwLineRef.current, { strokeDashoffset: 0, duration: 0.5, ease: 'none' }, 0.3)
      .to(uwDotRef.current, { opacity: 1, scale: 1, duration: 0.15, ease: 'none' }, 0.8)
      .to(textCards[1], { opacity: 1, duration: 0.3, ease: 'none' }, 0.6)
      .to(uwLineSecondaryRef.current, { strokeDashoffset: 0, duration: 0.5, ease: 'none' }, 0.9)
      .to(uwDotSecondaryRef.current, { opacity: 1, scale: 1, duration: 0.15, ease: 'none' }, 1.4)
      .to([textCards[0], uwLineRef.current, uwDotRef.current], { opacity: 0, duration: 0.3, ease: 'none' }, 1.5)
      .to([textCards[1], uwLineSecondaryRef.current, uwDotSecondaryRef.current], { opacity: 0, duration: 0.3, ease: 'none' }, 1.65)
      .to(textCards[2], { opacity: 1, duration: 0.3, ease: 'none' }, 1.9)
      .to(uwLineTertiaryRef.current, { strokeDashoffset: 0, duration: 0.4, ease: 'none' }, 2.0)
      .to(uwDotTertiaryRef.current, { opacity: 1, scale: 1, duration: 0.15, ease: 'none' }, 2.4)
      .to([textCards[2], uwLineTertiaryRef.current, uwDotTertiaryRef.current], { opacity: 0, duration: 0.3, ease: 'none' }, 2.7)
      .to(textCards[3], { opacity: 1, duration: 0.3, ease: 'none' }, 3.0)
      .to(textCards[4], { opacity: 1, duration: 0.3, ease: 'none' }, 3.2)
      .to(uwLineQuaternaryRef.current, { strokeDashoffset: 0, duration: 0.4, ease: 'none' }, 3.3)
      .to(uwLineQuinaryRef.current, { strokeDashoffset: 0, duration: 0.4, ease: 'none' }, 3.4)
      .to(uwDotQuaternaryRef.current, { opacity: 1, scale: 1, duration: 0.15, ease: 'none' }, 3.5)
      .to(uwDotQuinaryRef.current, { opacity: 1, scale: 1, duration: 0.15, ease: 'none' }, 3.6)
      .to([textCards[3], uwLineQuaternaryRef.current, uwDotQuaternaryRef.current], { opacity: 0, duration: 0.3, ease: 'none' }, 3.9)
      .to([textCards[4], uwLineQuinaryRef.current, uwDotQuinaryRef.current], { opacity: 0, duration: 0.3, ease: 'none' }, 3.9)
      .to(images[3], { opacity: 1, duration: 0.3, ease: 'none' }, 4.8)
      .to(textCards[5], { opacity: 1, duration: 0.3, ease: 'none' }, 4.9)
      .to(uwLineSenaryRef.current, { strokeDashoffset: 0, duration: 0.4, ease: 'none' }, 5.0)
      .to(uwDotSenaryRef.current, { opacity: 1, scale: 1, duration: 0.15, ease: 'none' }, 5.2)
      .to([textCards[5], uwLineSenaryRef.current, uwDotSenaryRef.current], { opacity: 0, duration: 0.3, ease: 'none' }, 5.7)
      .to(images[0], { opacity: 0, duration: 0.3, ease: 'none' }, 1.5)
      .to(images[1], { opacity: 1, duration: 0.3, ease: 'none' }, 1.8)
      .to(images[1], { opacity: 0, duration: 0.3, ease: 'none' }, 2.85)
      .to(images[2], { opacity: 1, duration: 0.3, ease: 'none' }, 2.8)
      .to(images[2], { opacity: 0, duration: 0.3, ease: 'none' }, 4.7)
      .to(images[3], { opacity: 1, duration: 0.3, ease: 'none' }, 4.8);

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <section className={styles.about} ref={aboutSectionRef}>
      <div className={styles.aboutTopBar} ref={aboutBarRef}>
        {Array.from({ length: 20 }, (_, index) => (
          <div
            key={index}
            className={styles.aboutLogoItem}
            style={{ left: `${index * 190}px` }}
          >
            <img src="/logo/QUTLOT Logo 3.svg" alt="Logo 3" />
          </div>
        ))}
      </div>
      <div className={styles.aboutContent}>
        <div className={styles.aboutTextBox}>
          <p className={styles.aboutLabel}>ABOUT</p>
          <h2 className={styles.aboutTitle}>Engineered for you</h2>
          <p className={styles.aboutText}>
            Every detail of QUTLOT underwear is designed around anatomy and movement. Build to support, adapt and move with your body
          </p>
          <div className={styles.aboutDivider}>
            <svg width="75" height="1" viewBox="0 0 75 1" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="75" height="1" fill="#9F978C" />
            </svg>
          </div>
        </div>
        <div className={styles.UW_Content} ref={uwContentRef}>
          <div
            ref={(el) => {
              if (el) uwTextCardsRef.current[0] = el;
            }}
            className={styles.uwTextCard}
          >
            <h3 className={styles.uwTextTitle}>ANATOMICAL FRONT SHELL.</h3>
            <p className={styles.uwTextDescription}>
              Spatially designed pouch for natural support and comfort.
            </p>
          </div>
          <svg className={styles.uwLine} width="435" height="16" viewBox="0 0 435 16" aria-hidden="true">
            <line
              ref={uwLineRef}
              x1="0"
              y1="8"
              x2="435"
              y2="8"
              className={styles.uwLinePath}
            />
            <circle
              ref={uwDotRef}
              cx="435"
              cy="8"
              r="4"
              className={styles.uwLineDot}
            />
          </svg>
          <div
            ref={(el) => {
              if (el) uwTextCardsRef.current[1] = el;
            }}
            className={`${styles.uwTextCard} ${styles.uwTextCardSecondary}`}
          >
            <h3 className={styles.uwTextTitle}>SEAMLESS FRONT PANEL</h3>
            <p className={styles.uwTextDescription}>
              Minimizes friction and adapts to your movement.
            </p>
          </div>
          <svg className={styles.uwLineSecondary} width="370" height="16" viewBox="0 0 370 16" aria-hidden="true">
            <line
              ref={uwLineSecondaryRef}
              x1="0"
              y1="8"
              x2="370"
              y2="8"
              className={styles.uwLinePath}
            />
            <circle
              ref={uwDotSecondaryRef}
              cx="370"
              cy="8"
              r="4"
              className={styles.uwLineDot}
            />
          </svg>
          <div
            ref={(el) => {
              if (el) uwTextCardsRef.current[2] = el;
            }}
            className={`${styles.uwTextCard} ${styles.uwTextCardTertiary}`}
          >
            <h3 className={styles.uwTextTitle}>DYNAMIC WAISTBAND</h3>
            <p className={styles.uwTextDescription}>
              Spatially designed pouch for natural support and comfort.
            </p>
          </div>
          <svg className={styles.uwLineTertiary} width="320" height="16" viewBox="0 0 320 16" aria-hidden="true">
            <line
              ref={uwLineTertiaryRef}
              x1="0"
              y1="8"
              x2="320"
              y2="8"
              className={styles.uwLinePath}
            />
            <circle
              ref={uwDotTertiaryRef}
              cx="320"
              cy="8"
              r="4"
              className={styles.uwLineDot}
            />
          </svg>
          <div
            ref={(el) => {
              if (el) uwTextCardsRef.current[3] = el;
            }}
            className={`${styles.uwTextCard} ${styles.uwTextCardQuaternary}`}
          >
            <h3 className={styles.uwTextTitle}>SUPPORT ZONE</h3>
            <p className={styles.uwTextDescription}>
              Targeted structure for optimal support where it matters.
            </p>
          </div>
          <svg className={styles.uwLineQuaternary} width="280" height="16" viewBox="0 0 280 16" aria-hidden="true">
            <line
              ref={uwLineQuaternaryRef}
              x1="0"
              y1="8"
              x2="280"
              y2="8"
              className={styles.uwLinePath}
            />
            <circle
              ref={uwDotQuaternaryRef}
              cx="280"
              cy="8"
              r="4"
              className={styles.uwLineDot}
            />
          </svg>
          <div
            ref={(el) => {
              if (el) uwTextCardsRef.current[4] = el;
            }}
            className={`${styles.uwTextCard} ${styles.uwTextCardQuinary}`}
          >
            <h3 className={styles.uwTextTitle}>4-WAY STRETCH FABRIC</h3>
            <p className={styles.uwTextDescription}>
              High-performance material that moves with you in every direction.
            </p>
          </div>
          <svg className={styles.uwLineQuinary} width="300" height="16" viewBox="0 0 300 16" aria-hidden="true">
            <line
              ref={uwLineQuinaryRef}
              x1="0"
              y1="8"
              x2="300"
              y2="8"
              className={styles.uwLinePath}
            />
            <circle
              ref={uwDotQuinaryRef}
              cx="300"
              cy="8"
              r="4"
              className={styles.uwLineDot}
            />
          </svg>
          <div
            ref={(el) => {
              if (el) uwTextCardsRef.current[5] = el;
            }}
            className={`${styles.uwTextCard} ${styles.uwTextCardSenary}`}
          >
            <h3 className={styles.uwTextTitle}>REAR CONTOUR FIT</h3>
            <p className={styles.uwTextDescription}>
              Engineered rear panel construction that follows the body naturally for a secure and adaptive fit.
            </p>
          </div>
          <svg className={styles.uwLineSenary} width="300" height="16" viewBox="0 0 300 16" aria-hidden="true">
            <line
              ref={uwLineSenaryRef}
              x1="0"
              y1="8"
              x2="300"
              y2="8"
              className={styles.uwLinePath}
            />
            <circle
              ref={uwDotSenaryRef}
              cx="300"
              cy="8"
              r="4"
              className={styles.uwLineDot}
            />
          </svg>
          {UW_IMAGES.map((src, index) => (
            <img
              key={src}
              ref={(el) => {
                if (el) uwImagesRef.current[index] = el;
              }}
              src={src}
              alt={`UW Visual ${index + 1}`}
              className={styles.uwImage}
            />
          ))}
        </div>
      </div>
      <div className={styles.aboutSectionIndicator}>
        <div className={styles.aboutIndicatorTrack} />
        <div ref={indicatorFillRef} className={styles.aboutIndicatorFill} />
      </div>
    </section>
  );
}
