import {mountMascot} from './mascot.mjs?v=c2da89';
import {setupSparkles} from './games-sparkle.mjs';
const motion = matchMedia('(prefers-reduced-motion: reduce)');

const clamp = (number, min, max) => Math.min(max, Math.max(min, number));

const hero = document.querySelector('.kv');
const trackPhone = mountMascot(hero,motion);
const bands = [...document.querySelectorAll('.zone--kurashi .band')];
const games = document.getElementById('games');
const gamesCard = games.querySelector('.games-card');
const tabs = [...document.querySelectorAll('.switch .tab')];
const tabSections = tabs.map((tab) => document.getElementById(tab.dataset.tab));
const tabBar = document.querySelector('.switch');

function updateTab() {
  const barBottom = tabBar.getBoundingClientRect().bottom + 24;
  let activeIndex = -1;
  tabSections.forEach((el, index) => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= barBottom && rect.bottom > barBottom) activeIndex = index;
  });
  tabs.forEach((tab, index) => {
    const isCurrent = index === activeIndex;
    tab.classList.toggle('is-active', isCurrent);
    if (isCurrent) tab.setAttribute('aria-current', 'true');
    else tab.removeAttribute('aria-current');
  });
}

const visibleBands = new Set();
const updateDepth = () => {
  if (motion.matches) return;
  const heroRect = hero.getBoundingClientRect();
  if (heroRect.bottom > 0) {
    const maxDepth = matchMedia('(max-width: 1023px)').matches ? 10 : 30;
    hero.style.setProperty('--hero-depth', clamp(-heroRect.top * .08, 0, maxDepth) + 'px');
    trackPhone();
  }
  for (const band of visibleBands) {
    const rect = band.querySelector('.band-photo').getBoundingClientRect();
    const progress = clamp((innerHeight / 2 - rect.top - rect.height / 2) / (innerHeight * .64), -1, 1);
    const depth = progress * Math.min(8, rect.height * .019);
    band.style.setProperty('--brand-image-depth', depth.toFixed(2) + 'px');
    band.style.setProperty('--brand-text-depth', (-depth * .76).toFixed(2) + 'px');
  }
};

let scrollFrame = 0;
function onScroll() {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    updateTab();
    updateDepth();
  });
}
addEventListener('scroll', onScroll, {passive:true});
addEventListener('resize', onScroll);
onScroll();

const bandObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const band = entry.target.closest('.band');
    if (entry.isIntersecting) {
      band.classList.add('is-seen');
      visibleBands.add(band);
    } else {
      visibleBands.delete(band);
    }
  }
  onScroll();
}, {threshold:.01, rootMargin:'0px 0px 80px 0px'});
bands.forEach((band) => bandObserver.observe(band));

const revealObserver = new IntersectionObserver((entries, observer) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('is-seen');
    observer.unobserve(entry.target);
  }
}, {threshold:.01, rootMargin:'0px 0px 40px 0px'});
document.querySelectorAll('[data-reveal]').forEach((element) => revealObserver.observe(element));
document.documentElement.classList.add('motion-ready');

function clearGamePointer() {
  gamesCard.style.removeProperty('--game-x');
  gamesCard.style.removeProperty('--game-y');
}
gamesCard.addEventListener('pointermove', (event) => {
  if (motion.matches || event.pointerType !== 'mouse') return;
  const rect = gamesCard.getBoundingClientRect();
  gamesCard.style.setProperty('--game-x', ((event.clientX - rect.left) / rect.width - .5) * 17 + 'px');
  gamesCard.style.setProperty('--game-y', ((event.clientY - rect.top) / rect.height - .5) * 15 + 'px');
}, {passive:true});
gamesCard.addEventListener('pointerleave', clearGamePointer);

setupSparkles(games, gamesCard, motion);
motion.addEventListener('change', () => {
  if (motion.matches) {
    clearGamePointer();
    hero.style.removeProperty('--hero-depth');
    trackPhone();
    for (const band of bands) {
      band.style.removeProperty('--brand-image-depth');
      band.style.removeProperty('--brand-text-depth');
    }
  } else onScroll();
});
