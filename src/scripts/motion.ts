import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const media = gsap.matchMedia();
media.add('(prefers-reduced-motion: no-preference)', () => {
  const symbol = document.querySelector<HTMLImageElement>('.hero-symbol');
  let scene: HTMLDivElement | undefined;
  let travelingCircle: HTMLDivElement | undefined;
  let journeyMedia: ReturnType<typeof gsap.matchMedia> | undefined;

  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  const homeEntry = !window.location.hash || ['#top', '#main'].includes(window.location.hash);
  if (symbol && homeEntry && navigation?.type !== 'back_forward') {
    // A normal homepage visit or reload should always show the entrance.
    // #top and #main are homepage anchors, not section deep links.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    // The reveal lands on the circle in the supplied logo's SVG viewBox.
    const bounds = symbol.getBoundingClientRect();
    const dotX = bounds.left + bounds.width * (496 / 640);
    const dotY = bounds.top + bounds.height * (113 / 710);
    const dotRadius = bounds.width * (91 / 640);
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const coverRadius = Math.hypot(window.innerWidth, window.innerHeight);
    scene = document.createElement('div');
    scene.className = 'brand-reveal-scene';
    scene.setAttribute('aria-hidden', 'true');
    document.body.append(scene);

    const entrance = gsap.timeline({ defaults: { ease: 'power3.inOut' } });
    entrance.set(scene, { clipPath: `circle(18px at ${centerX}px ${centerY}px)` })
      .to(scene, { clipPath: `circle(${coverRadius}px at ${centerX}px ${centerY}px)`, duration: 1.05 }, .55)
      .from('.site-header, .hero-bottom', { opacity: 0, y: 12, duration: 1, stagger: .12, clearProps: 'all' }, 1.9)
      .from('.hero-line', { y: 55, opacity: 0, duration: 1.3, stagger: .2, ease: 'power3.out', clearProps: 'all' }, 2.05)
      .from(symbol, { opacity: 0, duration: .5, clearProps: 'all' }, 2)
      .from('.identity-orbit', { scale: .85, opacity: 0, duration: 1.4, clearProps: 'all' }, 2)
      .to(scene, { clipPath: `circle(${dotRadius}px at ${dotX}px ${dotY}px)`, duration: 1.65, ease: 'power3.inOut' }, 1.7)
      .to(scene, { opacity: 0, duration: .35, onComplete: () => scene?.remove() }, 3.35);
  } else if (symbol) {
    // Deep links and restored scroll positions should never replay the full scene.
    gsap.from('.hero-line', { y: 20, duration: .6, stagger: .08, clearProps: 'all' });
  }

  if (symbol) {
    gsap.to('.identity-orbit', { scale: 1.16, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
  }
  if (symbol) {
    travelingCircle = document.createElement('div');
    travelingCircle.className = 'traveling-circle';
    travelingCircle.setAttribute('aria-hidden', 'true');
    const circleTrack = document.createElement('div');
    circleTrack.className = 'circle-track';
    circleTrack.setAttribute('aria-hidden', 'true');
    circleTrack.append(travelingCircle);
    document.body.append(circleTrack);
    const circle = travelingCircle;
    // Rebuild measurements at breakpoints so the path stays aligned to sections.
    journeyMedia = gsap.matchMedia();
    journeyMedia.add({ desktop: '(min-width: 701px)', mobile: '(max-width: 700px)' }, () => {
      const footerDot = document.querySelector<SVGCircleElement>('.footer-symbol circle');
      if (!footerDot) return;
      const destination = () => {
        const bounds = footerDot.getBoundingClientRect();
        return {
          x: bounds.left + bounds.width / 2 - 50,
          y: bounds.top + window.scrollY - ScrollTrigger.maxScroll(window) + bounds.height / 2 - 50,
          scale: bounds.width / 100,
        };
      };
      // One vertical axis, aligned to the final logo. Never cross the content.
      gsap.set(footerDot, { opacity: 0 });
      gsap.set(circle, { x: () => destination().x, y: 30, scale: .12, opacity: 0, backgroundColor: '#ff4d00', borderWidth: 0 });
      const journey = gsap.timeline({ scrollTrigger: {
        trigger: '.hero', start: 'bottom top', end: 'max',
        scrub: .7, invalidateOnRefresh: true,
      } });
      journey.to(circle, { opacity: 1, duration: .04, ease: 'none' }, 0);
      journey.to(circle, {
        x: () => destination().x,
        y: () => destination().y,
        duration: 1, ease: 'none',
      }, 0);
      journey.to(circle, { scale: () => destination().scale, duration: .12, ease: 'power2.out' }, .88);
      const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => { cancelAnimationFrame(refreshFrame); journey.scrollTrigger?.kill(); journey.kill(); };
    });

    gsap.utils.toArray<HTMLElement>('.service-row').forEach(row => {
      gsap.from(row, { y: 12, opacity: .7, duration: .7, ease: 'power2.out', scrollTrigger: { trigger: row, start: 'top 88%', end: 'top 62%', scrub: 1 } });
    });
    gsap.from('.client-row-btn', { y: 12, opacity: 0, stagger: .035, duration: .5, ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.client-showcase', start: 'top 88%', once: true } });
  }
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(element => {
    gsap.from(element, { y: 30, duration: .85, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 94%', once: true } });
  });

  return () => { journeyMedia?.revert(); scene?.remove(); travelingCircle?.parentElement?.remove(); };
});
