'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heroStyles from '../Hero/Hero.module.css';
import styles from './Experience.module.css';
import { SectionIndicator } from '../SectionIndicator/SectionIndicator';

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const experienceSectionRef = useRef<HTMLElement | null>(null);
  const imageRefs = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    if (!experienceSectionRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: experienceSectionRef.current,
        pin: true,
        start: 'top top',
        end: '+=4000',
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: -1,
      },
    });

    const images = imageRefs.current;
    if (images.length === 4) {
      gsap.set(images, {
        filter: 'blur(4px) drop-shadow(0 0 20px rgba(178, 169, 156, 0.75))',
      });

      tl.to(images[0], {
        filter: 'blur(0px) drop-shadow(0 0 20px rgba(178, 169, 156, 0.75))',
        duration: 0.8,
        ease: 'none',
      }, 0)
        .to(images[1], {
          filter: 'blur(0px) drop-shadow(0 0 20px rgba(178, 169, 156, 0.75))',
          duration: 0.8,
          ease: 'none',
        }, 0.8)
        .to(images[2], {
          filter: 'blur(0px) drop-shadow(0 0 20px rgba(178, 169, 156, 0.75))',
          duration: 0.8,
          ease: 'none',
        }, 1.6)
        .to(images[3], {
          filter: 'blur(0px) drop-shadow(0 0 20px rgba(178, 169, 156, 0.75))',
          duration: 0.8,
          ease: 'none',
        }, 2.4);
    }

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <section id="experience-section" ref={experienceSectionRef} className={`${heroStyles.hero} ${styles.experience}`}>
      <div className={styles.experienceContent}>
        <div className={styles.experienceTextBox}>
          <p className={styles.experienceLabel}>EXPERIENCE</p>
          <h2 className={styles.experienceTitle}>Under pressure. In control.</h2>
          <p className={styles.experienceText}>
            Designed for movement. Engineered for comfort. Made to stay with you.
          </p>
          <div className={styles.experienceDivider}>
            <svg width="75" height="1" viewBox="0 0 75 1" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="75" height="1" fill="#9F978C" />
            </svg>
          </div>
        </div>
      </div>
      <img
        src="/logo/QUTLOT Logo 3.svg"
        alt="QUTLOT Logo 3"
        className={styles.experienceLogo}
      />
      <div className={styles.fotos}>
        <div className={styles.photoLabel}>
          <span className={styles.photoLabelText}>
            CARRIED<br />DAILY
          </span>
        </div>
        <img
          ref={(el) => {
            if (el) imageRefs.current[0] = el;
          }}
          src="/Pictures/section%203/mol1.PNG"
          alt="mol1"
          className={styles.mol1}
        />
        <div className={styles.photoLabelBlack}>
          <span className={styles.photoLabelText}>FROM MORNING<br />TO NIGHT</span>
        </div>
        <img
          ref={(el) => {
            if (el) imageRefs.current[1] = el;
          }}
          src="/Pictures/section%203/black1.PNG"
          alt="black1"
          className={styles.black1}
        />
        <div className={styles.photoLabelWhite}>
          <span className={styles.photoLabelText}>EVERYDAY FOUNDATION</span>
        </div>
        <img
          ref={(el) => {
            if (el) imageRefs.current[2] = el;
          }}
          src="/Pictures/section%203/white1.PNG"
          alt="white1"
          className={styles.white1}
        />
        <div className={styles.photoLabelChine}>
          <span className={styles.photoLabelText}>
            SECOND NATURE<br />BUILD FOR MOVEMENT
          </span>
        </div>
        <img
          ref={(el) => {
            if (el) imageRefs.current[3] = el;
          }}
          src="/Pictures/section%203/chine3.PNG"
          alt="Chine 3"
          className={styles.chine3}
        />
      </div>
      <div className={styles.experienceIndicatorWrapper}>
        <SectionIndicator
          triggerId="experience-section"
          start="top top"
          end="+=4000"
        />
      </div>
    </section>
  );
}
