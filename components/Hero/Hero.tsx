'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Hero.module.css';
import { disableLenis, enableLenis, lockScroll, unlockScroll } from '../LenisProvider';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroLineFillRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const [interactive, setInteractive] = useState(false);
  const [finalState, setFinalState] = useState(false);

  const letterPositions = {
    x: ['-17vw', '0vw', '16.5vw', '-16.5vw', '0vw', '16.5vw'],
    y: ['-16.2vh', '-16.2vh', '-15.7vh', '15.7vh', '16.2vh', '15.7vh'],
  };

  useLayoutEffect(() => {
    const logo = logoRef.current;
    if (!logo) return;

    const letters = Array.from(
      logo.querySelectorAll<SVGSVGElement>('svg')
    );

    if (!letters.length) return;

    if (finalState) {
      gsap.set(letters, {
        x: (index) => letterPositions.x[index] || '0vw',
        y: (index) => letterPositions.y[index] || '0vh',
        color: (index) => (index === 0 ? '#4A4B4D' : '#1E1C21'),
        opacity: 1,
      });

      gsap.set(logo, {
        scale: 2.5,
      });

      setInteractive(true);
      return;
    }

    lockScroll();
    disableLenis();

    const tl = gsap.timeline();

    tl.fromTo(
      letters,
      {
        x: '100vw',
        opacity: 0,
      },
      {
        duration: 0.9,
        x: 0,
        opacity: 1,
        stagger: 0.08,
        ease: 'power3.out',
      }
    )
      .to(
        logo,
        {
          duration: 0.6,
          scale: 2.5,
          ease: 'power3.inOut',
        },
        '+=0.15'
      )
      .to(
        letters,
        {
          duration: 1.1,
          x: (index) => letterPositions.x[index] || '0vw',
          y: (index) => letterPositions.y[index] || '0vh',
          color: (index) => (index === 0 ? '#4A4B4D' : '#1E1C21'),
          stagger: 0.08,
          ease: 'power3.inOut',
        },
        '<'
      )
      .call(() => {
        unlockScroll();
        enableLenis();
        setInteractive(true);
      });

    return () => {
      unlockScroll();
      enableLenis();
      tl.kill();
    };
  }, [finalState]);



  useLayoutEffect(() => {
    if (!interactive) return;

    const heroContent = heroContentRef.current;
    const hero = heroRef.current;

    if (!heroContent || !hero) return;

    const textWords = Array.from(
      heroContent.querySelectorAll<HTMLSpanElement>(`.${styles.heroWord}`)
    );

    gsap.set(heroContent, {
      xPercent: -18,
      opacity: 1,
    });

    gsap.set(textWords, {
      color: '#B2A99C',
      opacity: 0.08,
    });

    const heroVideo = videoRef.current;
    const scrollHint = scrollHintRef.current;

    if (heroVideo) {
      gsap.set(heroVideo, {
        scale: 0.8,
        opacity: 0.5,
      });
    }

    const idleTimeline = scrollHint
      ? gsap.timeline({ repeat: -1, yoyo: true })
          .to(scrollHint, {
            opacity: 0.95,
            duration: 0.5,
            ease: 'power1.inOut',
          })
          .to(scrollHint, {
            opacity: 0.25,
            duration: 0.5,
            ease: 'power1.inOut',
          })
      : null;

    const scrollTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        pin: true,
        scrub: 1,
        start: 'top top',
        end: '+=4000',
        anticipatePin: 1,
        onUpdate: (self) => {
          if (self.progress > 0 && idleTimeline) {
            idleTimeline.kill();
          }
          if (heroLineFillRef.current) {
            heroLineFillRef.current.style.width = `${self.progress * 100}%`;
          }
        },
      },
    });


    scrollTimeline.to(
      textWords,
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.25,
        duration: 0.05,
      },
      0.1
    );
    if (heroVideo) {
      scrollTimeline.to(
        heroVideo,
        {
          xPercent: -100,
          yPercent: -100,
          scale: 2,
          opacity: 1,
          ease: 'none',
          duration: 0.5,
        },
        1.5
      );
      scrollTimeline.to(
        heroVideo,
        {
          xPercent: -150,
          yPercent: -150,
          scale: 4.5,
          opacity: 1,
          ease: 'none',
          duration: 1,
        },
        2.5
      );
      scrollTimeline.to(
        heroVideo,
        {
          xPercent: -250,
          yPercent: -250,
          scale: 8,
          opacity: 1,
          ease: 'none',
          duration: 1.5,
        },
        4.2
      );
    }
    return () => {
      scrollTimeline.kill();      if (idleTimeline) {
        idleTimeline.kill();
      }    };
  }, [interactive]);

  const handleQClick = () => {
    if (!interactive) return;
    heroRef.current?.scrollIntoView({ behavior: 'smooth' });
    setFinalState(true);
  };

  return (
    <section className={styles.hero} ref={heroRef}>
      <div ref={heroContentRef} className={styles.heroContent}>
        <h1 className={styles.heroTitle}>
          <span className={styles.heroWord}>Form</span>{' '}
          <span className={styles.heroWord}>Follows</span>{' '}
          <span className={styles.heroWord}>Feeling</span>
        </h1>
        <p className={styles.heroDescription}>
          <span className={styles.heroWord}>Anatomical</span>{' '}
          <span className={styles.heroWord}>underwear</span>{' '}
          <span className={styles.heroWord}>system</span>{' '}
          <span className={styles.heroWord}>with</span>{' '}
          <span className={styles.heroWord}>thoughtful</span>{' '}
          <span className={styles.heroWord}>construction</span>{' '}
          <span className={styles.heroWord}>and</span>{' '}
          <span className={styles.heroWord}>comfort</span>{' '}
          <span className={styles.heroWord}>where</span>{' '}
          <span className={styles.heroWord}>it</span>{' '}
          <span className={styles.heroWord}>truly</span>{' '}
          <span className={styles.heroWord}>matters.</span>
        </p>
        <div className={styles.heroProgressLine}>
          <div ref={heroLineFillRef} className={styles.heroProgressFill} />
        </div>
      </div>
      <div ref={scrollHintRef} className={styles.scrollHint}>scroll</div>
      <video
        ref={videoRef}
        className={styles.heroVideo}
        src="/HERO_video.mp4"
        muted
        playsInline
        autoPlay
        loop
      />
      <div className={styles.logoLayer}>
        <div className={styles.logo} ref={logoRef}>
          <svg
            className={`${styles.letter} ${styles.q}`}
            onClick={handleQClick}
            style={{ pointerEvents: interactive ? 'auto' : 'none' }}
            width="66"
            height="67"
            viewBox="0 0 66 67"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M53.3498 25.6518C53.3498 25.4303 53.3498 25.2088 53.3306 24.9873C53.3123 24.5821 53.2931 24.176 53.2748 23.7708C53.2373 23.4017 53.1998 23.0144 53.1624 22.6452C53.1249 22.295 53.0874 21.9446 53.05 21.5944C53.0317 21.5394 53.0317 21.4837 53.0125 21.4287C52.9193 20.7272 52.8067 20.0456 52.6568 19.382C52.4511 18.4779 52.207 17.6108 51.9454 16.7816C51.833 16.4313 51.7022 16.099 51.5706 15.7668C51.3457 15.1401 51.0841 14.5503 50.8026 13.9416C50.5593 13.3887 50.2787 12.8539 49.9788 12.3371C49.5106 11.5258 49.005 10.7325 48.4435 9.97703C48.3685 9.88425 48.3119 9.79249 48.2378 9.70059C48.0879 9.51601 47.9379 9.31251 47.7697 9.12882C47.2448 8.48319 46.6642 7.85649 46.0653 7.2478C46.0461 7.22889 46.0095 7.19192 45.9903 7.17389C45.6722 6.86058 45.3539 6.56521 45.0166 6.26983C44.8292 6.10416 44.6417 5.9385 44.436 5.77185C44.0245 5.4216 43.5939 5.09019 43.1623 4.776C42.5259 4.33386 41.8713 3.90973 41.1965 3.52255C41.1215 3.44868 41.0282 3.41184 40.9532 3.37491C40.6351 3.20836 40.3351 3.04272 40.0169 2.89498C39.9794 2.85805 39.9602 2.83997 39.9237 2.83997C39.4738 2.60043 39.0057 2.37892 38.5193 2.19435C37.8637 1.89897 37.1898 1.65955 36.515 1.43804C35.8219 1.21741 35.1106 1.01394 34.3809 0.848272C32.021 0.276516 29.4745 0 26.7407 0C23.7444 0 20.9538 0.350256 18.3891 1.01391C17.5278 1.23542 16.6848 1.51188 15.8793 1.80717C15.0555 2.12048 14.2509 2.47084 13.4636 2.87692C13.1079 3.04259 12.7521 3.2272 12.4148 3.4298C10.5797 4.46261 8.8946 5.73492 7.35939 7.24768C5.89829 8.66767 4.66302 10.2344 3.65178 11.9498C3.37014 12.4288 3.10871 12.9456 2.84628 13.4436C2.75306 13.6093 2.65886 13.7758 2.58385 13.9595C2.50884 14.1261 2.43391 14.2917 2.35979 14.4764C2.15317 14.9005 1.96576 15.3427 1.79753 15.8037C1.76003 15.8964 1.72252 15.9882 1.68511 16.081C1.5727 16.4123 1.44189 16.7627 1.32948 17.1318C1.23626 17.4452 1.14295 17.7774 1.04874 18.0907C0.955528 18.4779 0.861292 18.8651 0.767977 19.2523C0.674762 19.7133 0.561356 20.1744 0.487242 20.6353C0.393032 21.1153 0.318117 21.5763 0.262307 22.0553C0.206498 22.5164 0.149896 22.9774 0.112391 23.4384C0.0373816 24.3425 0 25.2455 0 26.1865V30.4645C0 31.4046 0.0374811 32.3086 0.112391 33.2127C0.149896 33.6738 0.206597 34.1348 0.262307 34.5957C0.299812 35.019 0.374751 35.4251 0.43056 35.8311C0.468065 35.9788 0.487244 36.1256 0.505548 36.2553C0.805488 37.9887 1.27357 39.6293 1.90995 41.1789C2.17239 41.9163 2.49052 42.6169 2.82797 43.2994C2.86547 43.3363 2.88377 43.3733 2.88377 43.3912C3.07119 43.7423 3.25862 44.0927 3.44515 44.424C3.65177 44.7932 3.8767 45.1435 4.10074 45.4938C4.32566 45.844 4.5689 46.1763 4.81303 46.5266C4.90625 46.6742 4.99957 46.8031 5.11198 46.9507C5.2619 47.1353 5.41192 47.3379 5.59935 47.5225C6.12322 48.1681 6.70391 48.7948 7.3028 49.4035C7.60273 49.7168 7.92087 49.9932 8.23912 50.2706C8.46405 50.4543 8.66977 50.6578 8.8947 50.8415C9.26955 51.1737 9.6627 51.4691 10.056 51.7636C10.2059 51.8743 10.3559 51.9851 10.5241 52.0958C10.7674 52.2615 11.0106 52.4091 11.2547 52.5757C11.3855 52.6675 11.5163 52.7414 11.6662 52.8153C11.9661 53.0368 12.2843 53.2025 12.6025 53.3682C12.8083 53.4789 12.9957 53.5896 13.2014 53.6814C14.9807 54.5855 16.91 55.286 18.9883 55.784V55.8029C21.3473 56.3738 23.8947 56.6511 26.6285 56.6511C29.3999 56.6511 31.9838 56.3558 34.3812 55.784C34.3995 55.784 34.4178 55.7651 34.437 55.7651C35.0551 55.6183 35.6723 55.4518 36.2538 55.2681H36.2721C36.5902 55.1574 36.8901 55.0466 37.2084 54.9359C37.3958 54.8809 37.5641 54.8071 37.7323 54.7333C38.0514 54.6226 38.3696 54.4929 38.6686 54.3641C39.0242 54.1985 39.3992 54.0319 39.7366 53.8482C40.073 53.7006 40.4104 53.516 40.7478 53.3313C41.0467 53.1837 41.3467 52.9991 41.6274 52.8334C44.1931 51.3215 46.403 49.3667 48.2563 46.9507C51.6641 42.4512 53.3684 36.9558 53.3684 30.4645V26.3333C53.3684 26.0938 53.3681 25.8724 53.3498 25.6518ZM36.9649 32.4565C36.9649 35.4621 36.0285 37.915 34.156 39.8139C32.2834 41.695 29.8111 42.6359 26.7407 42.6359C23.6702 42.6359 21.1787 41.6949 19.2687 39.8139C18.1642 38.7262 17.3779 37.4349 16.928 35.979C16.7781 35.499 16.6656 34.9831 16.5724 34.4662C16.4974 34.116 16.46 33.7656 16.4416 33.4154C16.4224 33.0651 16.4041 32.6959 16.4041 32.3087V24.1948C16.4041 23.8815 16.4224 23.5861 16.4416 23.2908C16.6657 20.8749 17.6211 18.8101 19.3254 17.0948C21.273 15.1399 23.7444 14.163 26.7408 14.163C29.8111 14.163 32.2835 15.1029 34.1561 16.984C35.1481 17.9798 35.8787 19.1235 36.3469 20.4507C36.5151 20.8937 36.6276 21.3358 36.7217 21.8157C36.74 21.8896 36.7583 21.9633 36.7583 22.0372C36.8333 22.3685 36.8708 22.7189 36.9083 23.088C36.9458 23.4933 36.965 23.9182 36.965 24.3423L36.9649 32.4565Z" fill="currentColor"/>
            <path d="M56.2015 47.7605L46.5055 57.5072L56.2986 66.9555L65.9946 57.2088L56.2015 47.7605Z" fill="currentColor"/>
          </svg>
          <svg className={styles.letter} width="52" height="54" viewBox="0 0 52 54" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M51.0878 0V28.3079C51.0878 35.9054 48.7407 42.0138 44.0464 46.6368C39.3539 51.2579 33.1849 53.5711 25.5448 53.5711C17.9046 53.5711 11.7356 51.2579 7.04137 46.6368C2.34709 42.0138 0 35.9054 0 28.3079V0H15.9377V30.3499C15.9377 33.1443 16.81 35.4207 18.5584 37.1758C20.3033 38.9326 22.6326 39.811 25.5448 39.811C28.4552 39.811 30.7827 38.9326 32.5312 37.1758C34.276 35.4207 35.1501 33.1443 35.1501 30.3499V0H51.0878Z" fill="currentColor"/>
          </svg>
          <svg className={styles.letter} width="49" height="52" viewBox="0 0 49 52" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.1344 12.6062H0V0H48.0826V12.6062H31.8397V51.2004H16.1344V12.6062Z" fill="currentColor"/>
          </svg>
          <svg className={styles.letter} width="41" height="53" viewBox="0 0 41 53" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.10789e-05 0H15.9652V39.2327H40.5697V52.0474H0L9.10789e-05 0Z" fill="currentColor"/>
          </svg>
          <svg className={styles.letter} width="53" height="56" viewBox="0 0 53 56" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.25328 7.14119C12.0881 2.38159 18.4529 0 26.3511 0C34.2493 0 40.5961 2.38159 45.3931 7.14119C50.1902 11.9025 52.5904 18.1724 52.5904 25.9488V30.0198C52.5904 37.7963 50.172 44.0643 45.339 48.8274C40.5024 53.587 34.1736 55.9686 26.351 55.9686C18.4527 55.9686 12.0879 53.587 7.25316 48.8274C2.41831 44.0643 0 37.7962 0 30.0198V25.9488C0 18.1723 2.41843 11.9025 7.25328 7.14119ZM18.9881 39.232C20.8712 41.0865 23.3256 42.0129 26.3512 42.0129C29.3769 42.0129 31.8132 41.0865 33.6584 39.232C35.5037 37.3775 36.4263 34.9605 36.4263 31.9826V23.986C36.4263 21.0064 35.5037 18.5911 33.6584 16.7366C31.8131 14.8821 29.3768 13.9557 26.3512 13.9557C23.3256 13.9557 20.8712 14.8821 18.9881 16.7366C17.1068 18.5911 16.1643 21.0063 16.1643 23.986V31.9826C16.1643 34.9604 17.1068 37.3775 18.9881 39.232Z" fill="currentColor"/>
          </svg>
          <svg className={styles.letter} width="49" height="52" viewBox="0 0 49 52" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M31.9483 38.5943H48.0826V51.2004H0V38.5943H16.2429V0H31.9483V38.5943Z" fill="currentColor"/>
          </svg>
        </div>
      </div>
    </section>
  );
}
  