import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function refreshScrollTriggers(): void {
  if (typeof window === 'undefined') return;
  window.requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
}

export function initLuxuryScrollAnimations(container: HTMLElement | null): () => void {
  if (!container || prefersReducedMotion()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    // Hero immediate entrance
    const heroItems = container.querySelectorAll<HTMLElement>('[data-gsap="hero-stagger"]');
    if (heroItems.length > 0) {
      gsap.fromTo(
        heroItems,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }

    // Subtle parallax on hero image
    const heroParallax = container.querySelector<HTMLElement>('[data-gsap="hero-parallax"]');
    if (heroParallax) {
      gsap.to(heroParallax, {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: heroParallax.parentElement || heroParallax,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    // Scroll-triggered section transitions
    const revealSections = container.querySelectorAll<HTMLElement>('[data-gsap="reveal"]');
    revealSections.forEach((section) => {
      gsap.fromTo(
        section,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            once: true,
            refreshPriority: 0,
          },
        }
      );
    });

    // Staggered card grid reveals
    const cardGrids = container.querySelectorAll<HTMLElement>('[data-gsap="stagger-grid"]');
    cardGrids.forEach((grid) => {
      const cards = grid.querySelectorAll<HTMLElement>('[data-gsap-card]');
      if (cards.length === 0) return;
      gsap.fromTo(
        cards,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 86%',
            once: true,
            refreshPriority: 0,
          },
        }
      );
    });
  }, container);

  refreshScrollTriggers();

  return () => ctx.revert();
}
