'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let scrollLockCount = 0;
let savedScrollTop = 0;
let originalHtmlOverflow = '';
let originalBodyOverflow = '';
let originalBodyPosition = '';
let originalBodyWidth = '';
let originalBodyTop = '';
let originalBodyLeft = '';

function preventDefault(event: Event) {
  if (event.cancelable) {
    event.preventDefault();
  }
}

function preventScrollKeys(event: KeyboardEvent) {
  const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
  if (scrollKeys.includes(event.key)) {
    event.preventDefault();
  }
}

export function disableLenis() {
  lenisInstance?.stop();
}

export function enableLenis() {
  lenisInstance?.start();
}

export function lockScroll() {
  scrollLockCount += 1;
  if (scrollLockCount !== 1) return;

  savedScrollTop = window.scrollY;
  originalHtmlOverflow = document.documentElement.style.overflow;
  originalBodyOverflow = document.body.style.overflow;
  originalBodyPosition = document.body.style.position;
  originalBodyWidth = document.body.style.width;
  originalBodyTop = document.body.style.top;
  originalBodyLeft = document.body.style.left;

  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
  document.body.style.position = 'fixed';
  document.body.style.width = '100%';
  document.body.style.top = `-${savedScrollTop}px`;
  document.body.style.left = '0';

  window.addEventListener('wheel', preventDefault, { passive: false });
  window.addEventListener('touchmove', preventDefault, { passive: false });
  window.addEventListener('keydown', preventScrollKeys, { passive: false });
}

export function unlockScroll() {
  if (scrollLockCount === 0) return;
  scrollLockCount -= 1;
  if (scrollLockCount !== 0) return;

  document.documentElement.style.overflow = originalHtmlOverflow;
  document.body.style.overflow = originalBodyOverflow;
  document.body.style.position = originalBodyPosition;
  document.body.style.width = originalBodyWidth;
  document.body.style.top = originalBodyTop;
  document.body.style.left = originalBodyLeft;

  window.removeEventListener('wheel', preventDefault);
  window.removeEventListener('touchmove', preventDefault);
  window.removeEventListener('keydown', preventScrollKeys);

  if (savedScrollTop) {
    window.scrollTo(0, savedScrollTop);
    savedScrollTop = 0;
  }
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 2,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      syncTouch: true,
    });

    lenisInstance = lenis;

    let requestId = 0;

    function raf(time: number) {
      lenis.raf(time);
      requestId = requestAnimationFrame(raf);
    }

    requestId = requestAnimationFrame(raf);

    ScrollTrigger.scrollerProxy(window, {
      scrollTop(value) {
        if (arguments.length) {
          lenis.scrollTo(value as number, { immediate: true });
          return value;
        }
        return lenis.scroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
      pinType: document.body.style.transform ? 'transform' : 'fixed',
    });

    const handleRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener('refresh', handleRefresh);
    ScrollTrigger.refresh();

    return () => {
      cancelAnimationFrame(requestId);
      lenis.destroy();
      lenisInstance = null;
      ScrollTrigger.removeEventListener('refresh', handleRefresh);
    };
  }, []);

  return <>{children}</>;
}
