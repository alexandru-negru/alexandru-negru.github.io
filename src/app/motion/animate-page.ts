import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { timelineAxis } from './timeline-axis';

gsap.registerPlugin(ScrollTrigger);

type Query = <T extends HTMLElement>(selector: string) => T;
type QueryAll = (selector: string) => HTMLElement[];

const OUT = 'power3.out';

/** Animă pagina și întoarce funcția care oprește totul. `intro` = prima încărcare, nu schimbarea limbii. */
export function animatePage(host: HTMLElement, nowLabel: string, intro: boolean): () => void {
  document.documentElement.classList.add('move');
  const $: Query = <T extends HTMLElement>(selector: string) => host.querySelector<T>(selector)!;
  const $$: QueryAll = (selector) => [...host.querySelectorAll<HTMLElement>(selector)];
  const axis = timelineAxis(host, nowLabel);

  const context = gsap.context(() => {
    if (intro) {
      $$('[data-split]').forEach(splitLetters);
      heroIntro($$);
      axis.play();
      revealOnScroll($, $$);
    } else {
      gsap.from($$('.top,.axis,.scurt,main'), {
        opacity: 0,
        duration: 0.45,
        ease: 'none',
        clearProps: 'opacity',
      });
      axis.enable();
    }
    speedRace($, $$, intro);
    rollingYears($$);
    wires($$);
    phoneBars($$);
    // poza rămâne puțin în urmă la derulare
    gsap.fromTo(
      $('.pic img'),
      { '--y': '0%' },
      {
        '--y': '7%',
        ease: 'none',
        scrollTrigger: { trigger: $('.top'), start: 'top top', end: 'bottom top', scrub: 0.3 },
      },
    );
    sections($, $$);
  });

  // Pragurile se recalculează o singură dată, după ce lățimea ferestrei s-a așezat
  let width = innerWidth;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const onResize = () => {
    if (innerWidth === width) return;
    width = innerWidth;
    clearTimeout(timer);
    timer = setTimeout(() => ScrollTrigger.refresh(), 150);
  };
  addEventListener('resize', onResize);

  return () => {
    removeEventListener('resize', onResize);
    clearTimeout(timer);
    axis.disable();
    context.revert();
    document.getElementById('fond')?.classList.remove('s1', 's2', 's3', 's4');
  };
}

/** Textul rămâne întreg în HTML pentru motoarele de căutare; literele se separă abia aici. */
function splitLetters(element: HTMLElement): void {
  const text = element.textContent!.trim();
  const parent = element.parentElement!;
  if (!parent.hasAttribute('aria-label')) {
    parent.setAttribute('aria-label', parent.textContent!.trim());
  }
  element.setAttribute('aria-hidden', 'true');
  element.replaceChildren(
    ...[...text].map((letter) => {
      const span = document.createElement('span');
      span.textContent = letter;
      return span;
    }),
  );
}

/** Pragul la care apare un element. Lângă capătul paginii nu poate depăși cât se poate derula. */
const startAt = (element: Element, viewport: number) => () =>
  Math.min(
    ScrollTrigger.maxScroll(window) - 40,
    element.getBoundingClientRect().top + scrollY - innerHeight * viewport,
  );

/**
 * Animația rulează o singură dată, la prima apariție. Fără `once: true`: la reîncărcarea paginii derulate,
 * ScrollTrigger își șterge declanșatoarele în timp ce le parcurge și toate animațiile se opresc.
 */
const onAppear = (trigger: Element, viewport: number) => ({
  trigger,
  start: startAt(trigger, viewport),
});

function heroIntro($$: QueryAll): void {
  const picture = $$('.pic');
  gsap.from($$('h1 .m>span'), { yPercent: 110, duration: 0.8, stagger: 0.032, ease: OUT });
  gsap.fromTo(
    picture,
    { clipPath: 'inset(100% 0% 0% 0% round 12px)' },
    {
      clipPath: 'inset(0% 0% 0% 0% round 12px)',
      duration: 1.1,
      delay: 0.15,
      ease: 'power3.inOut',
      clearProps: 'clipPath',
    },
  );
  gsap.from(picture, { '--z': 1.18, duration: 1.7, delay: 0.15, ease: OUT });
  gsap.from($$('.say,.say+p,.go'), {
    opacity: 0,
    y: 14,
    duration: 0.7,
    stagger: 0.09,
    delay: 0.25,
    ease: OUT,
  });
}

/** Titluri, rânduri și tehnologii: apar o singură dată, când ajung în ecran. */
function revealOnScroll($: Query, $$: QueryAll): void {
  $$('h2 .m>span').forEach((title) =>
    gsap.from(title, {
      yPercent: 110,
      duration: 0.8,
      ease: OUT,
      scrollTrigger: onAppear(title.parentElement!, 0.9),
    }),
  );
  $$('.body').forEach((body) =>
    gsap.from(body.children, {
      opacity: 0,
      y: 16,
      duration: 0.6,
      stagger: 0.07,
      ease: OUT,
      scrollTrigger: onAppear(body, 0.84),
    }),
  );
  $$('.body ul').forEach((list) =>
    gsap.from(list.children, {
      opacity: 0,
      x: -14,
      duration: 0.5,
      stagger: 0.07,
      ease: OUT,
      scrollTrigger: onAppear(list, 0.86),
    }),
  );
  $$('dl div').forEach((row) => {
    const timeline = gsap
      .timeline({ scrollTrigger: onAppear(row, 0.9) })
      .fromTo(row, { '--s': 0 }, { '--s': 1, duration: 0.7, ease: OUT })
      .from(row.firstElementChild, { opacity: 0, duration: 0.4 }, 0.1);
    const items = row.querySelectorAll('dd span');
    if (items.length) {
      timeline.from(items, { opacity: 0, y: 10, duration: 0.4, stagger: 0.035, ease: OUT }, 0.15);
    }
  });
  const mail = $('.mail');
  gsap.from($$('.mail .m>span'), {
    yPercent: 110,
    duration: 0.7,
    stagger: 0.022,
    ease: OUT,
    scrollTrigger: onAppear(mail, 0.92),
  });
  gsap.fromTo(
    mail,
    { '--u': '0%' },
    { '--u': '100%', duration: 0.9, delay: 0.6, ease: OUT, scrollTrigger: onAppear(mail, 0.92) },
  );
}

/** Barele pornesc cu aceeași viteză, deci cea optimizată termină de 2-5 ori mai repede. */
function speedRace($: Query, $$: QueryAll, intro: boolean): void {
  const chart = $('.oracle');
  const [before, twice, fiveTimes] = $$('.oracle u');
  const race = gsap.timeline({ paused: true });
  const run = (bar: HTMLElement, duration: number) =>
    race.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', duration }, 0);
  run(before, 2.6);
  run(twice, 1.3);
  run(fiveTimes, 0.52);
  race.from($$('.oracle .track span'), { opacity: 0, x: -10, duration: 0.4, ease: OUT }, 1.25);

  if (intro) {
    ScrollTrigger.create({
      trigger: chart,
      start: 'top 76%',
      onEnter: () => race.play(),
    });
  } else {
    race.progress(1);
  }
  chart.onpointerenter = () => {
    if (race.progress() === 1) race.restart();
  };
}

/** Anul mare de lângă titlu merge înapoi în timp pe măsura citirii. */
function rollingYears($$: QueryAll): void {
  $$('.side .year').forEach((element) => {
    let shown = '';
    const roll = (year: string, duration: number) => {
      if (year === shown) return;
      shown = year;
      [...year].forEach((digit, i) =>
        gsap.to(element.children[i].firstElementChild, {
          yPercent: -10 * Number(digit),
          duration,
          delay: duration && (3 - i) * 0.05,
          ease: 'power3.inOut',
          overwrite: true,
        }),
      );
    };
    roll(element.dataset['v']!, 0);

    element
      .closest('section')!
      .querySelectorAll('article')
      .forEach((article) => {
        const [first, last] = article.dataset['y']!.split(',').map(Number);
        const update = ({ isActive, progress }: ScrollTrigger) => {
          if (!isActive) return;
          const year = first < last ? last : Math.round(first + (last - first) * progress);
          roll(String(year), 0.55);
        };
        ScrollTrigger.create({
          trigger: article,
          start: 'top 45%',
          end: 'bottom 45%',
          onUpdate: update,
          onToggle: update,
        });
      });
  });
}

/** Linia se desenează odată cu derularea, iar punctul următor se aprinde când ajunge la el. */
function wires($$: QueryAll): void {
  $$('.wire article').forEach((article) => {
    const dot = article.querySelector('.dot')!;
    const next = article.nextElementSibling?.querySelector('.dot');
    next?.classList.add('off');

    const line: gsap.core.Timeline = gsap.timeline({
      defaults: { ease: 'none', duration: 1 },
      onUpdate: () => next?.classList.toggle('off', line.progress() < 0.999),
      scrollTrigger: {
        trigger: article,
        start: 'clamp(top+=14 60%)',
        end: 'clamp(bottom+=14 60%)',
        scrub: 0.4,
        invalidateOnRefresh: true,
      },
    });
    line
      .fromTo(article.querySelector('.seg'), { scaleY: 0 }, { scaleY: 1 }, 0)
      .fromTo(article.querySelector('.bead'), { y: 0 }, { y: () => article.offsetHeight }, 0);

    if (!article.previousElementSibling) {
      const update = ({ isActive }: ScrollTrigger) => dot.classList.toggle('off', !isActive);
      ScrollTrigger.create({
        trigger: dot,
        start: 'clamp(center 60%)',
        end: '+=99999',
        onToggle: update,
        onRefresh: update,
      });
    }
  });
}

/** Barele de pe telefon se umplu pe măsura derulării. */
function phoneBars($$: QueryAll): void {
  $$('.bara u').forEach((bar) =>
    gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: bar.closest('.bara'),
          start: 'top 96%',
          end: 'top 66%',
          scrub: 0.4,
        },
      },
    ),
  );
}

/** Culoarea fondului și linia din meniu urmează secțiunea curentă. */
function sections($: Query, $$: QueryAll): void {
  const background = document.getElementById('fond');
  // contactul contează și când nu mai poate urca până la mijlocul ecranului
  const contactStart = startAt($('#contact'), 0.5);

  ['#work', '#projects', '#edu'].forEach((id, i) =>
    ScrollTrigger.create({
      trigger: $(id),
      start: 'top 55%',
      end: 'bottom 45%',
      toggleClass: { targets: background!, className: 's' + (i + 1) },
    }),
  );
  ScrollTrigger.create({
    trigger: $('#contact'),
    start: contactStart,
    end: '+=99999',
    toggleClass: { targets: background!, className: 's4' },
  });

  const line = $('nav u');
  const links = $$('nav a[jump]') as HTMLAnchorElement[];
  const current = new Set<string>();
  const mark = () => {
    const link = links.filter((a) => current.has(a.hash) && a.offsetWidth).pop();
    const position = link
      ? { x: link.offsetLeft, scaleX: link.offsetWidth / 100, duration: 0.45 }
      : { scaleX: 0, duration: 0.3 };
    gsap.to(line, { ...position, ease: OUT, overwrite: true });
  };
  links.forEach((link) => {
    const contact = link.hash === '#contact';
    ScrollTrigger.create({
      trigger: $(link.hash),
      start: contact ? contactStart : 'top 45%',
      end: contact ? '+=99999' : 'bottom 45%',
      onToggle: ({ isActive }) => {
        if (isActive) current.add(link.hash);
        else current.delete(link.hash);
        mark();
      },
    });
  });
}
