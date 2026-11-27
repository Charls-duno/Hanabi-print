import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  // 4. TIMELINE
  const tl = gsap.timeline({ defaults: { duration: 0.8, ease: 'power2.out' } });

  // 4.1 POSITION PARAMETER
  tl.from('h1', { y: -40, opacity: 0 })
    .from('nav a', { y: -20, opacity: 0, stagger: 0.15 }, '-=0.4');

  // 4.2 CONTROLLING TIMELINE
  const replayBtn = document.getElementById('replayBtn');
  if (replayBtn) {
    replayBtn.addEventListener('click', () => tl.restart());
  }

  // Scroll reveals for sections
  gsap.utils.toArray('.reveal').forEach((sec) => {
    gsap.from(sec, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      scrollTrigger: { trigger: sec, start: 'top 85%' },
    });
  });

  // Cards and stats appear one after another
  gsap.utils.toArray('.card-grid, .stats').forEach((group) => {
    gsap.from(group.children, {
      y: 40,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: { trigger: group, start: 'top 85%' },
    });
  });
}