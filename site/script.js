// The page works without this file: each step is a link to its own panel.
const steps = [...document.querySelectorAll('.steps a')];
const panels = steps.map(step => document.querySelector(step.hash));

function selectStep(index) {
  steps.forEach((step, i) => {
    step.setAttribute('aria-selected', i === index);
    step.tabIndex = i === index ? 0 : -1;
    panels[i].hidden = i !== index;
  });
}

document.querySelector('.steps').setAttribute('role', 'tablist');
document.querySelector('.steps').setAttribute('aria-label', 'Pipeline steps');
steps.forEach((step, i) => {
  step.id = 'tab-' + i;
  step.setAttribute('role', 'tab');
  step.setAttribute('aria-controls', panels[i].id);
  panels[i].setAttribute('role', 'tabpanel');
  panels[i].setAttribute('aria-labelledby', step.id);

  step.addEventListener('click', event => {
    event.preventDefault();
    selectStep(i);
    // On a phone the panel sits below the list, so bring it into view.
    if (panels[i].getBoundingClientRect().top > innerHeight - 160) panels[i].scrollIntoView();
  });
  step.addEventListener('keydown', event => {
    const last = steps.length - 1;
    const next = {
      ArrowRight: i === last ? 0 : i + 1,
      ArrowDown: i === last ? 0 : i + 1,
      ArrowLeft: i === 0 ? last : i - 1,
      ArrowUp: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
      ' ': i,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectStep(next);
    steps[next].focus();
  });
});
selectStep(Math.max(0, steps.findIndex(step => step.hash === location.hash)));

// Mark the section being read in the nav.
const nav = document.querySelector('nav');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
let current;

function markSection() {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const link = atEnd
    ? links[links.length - 1]
    : links[sections.findLastIndex(section => section.getBoundingClientRect().top < innerHeight * 0.35)];
  if (link === current) return;
  current?.removeAttribute('aria-current');
  current = link;
  if (!link) return;
  link.setAttribute('aria-current', 'true');
  nav.scrollLeft = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
}

addEventListener('scroll', markSection, {passive: true});
addEventListener('resize', markSection);
markSection();
