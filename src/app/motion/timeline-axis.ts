import { gsap } from 'gsap';

/** Axa timpului: trecerea anilor la intrare și, cu mouse-ul, ce se întâmpla în fiecare an. */
export function timelineAxis(host: HTMLElement, nowLabel: string) {
  const axis = host.querySelector<HTMLElement>('.axis')!;
  const box = axis.querySelector<HTMLElement>('.years')!;
  const marker = axis.querySelector<HTMLElement>('.now')!;
  const tag = marker.querySelector<HTMLElement>('span')!;
  const lanes = [...axis.querySelectorAll<HTMLElement>('.run')];
  const runs = [...axis.querySelectorAll<HTMLElement>('.run a')];
  const [from, to, now] = ['from', 'to', 'now'].map((key) => Number(axis.dataset[key]));
  const percent = (year: number) => ((year - from) / (to - from)) * 100;
  const position = { year: now };

  const place = (year: number) => {
    marker.style.left = percent(year) + '%';
    tag.textContent = year > now - 0.03 ? nowLabel : String(Math.floor(year));
    tag.style.right = year < from + 1 ? 'auto' : '';
  };
  const reveal = (year: number) => {
    place(year);
    const hidden = 100 - percent(year) - 0.7;
    lanes.forEach((lane) => (lane.style.clipPath = `inset(-20px ${hidden}% -20px -10px)`));
  };
  const dim = (year: number | null) =>
    runs.forEach((run) => {
      const outside =
        year !== null && (year < Number(run.dataset['a']) || year > Number(run.dataset['b']));
      run.classList.toggle('dim', outside);
    });
  const moveTo = (year: number) =>
    gsap.to(position, {
      year,
      duration: 0.4,
      ease: 'power3.out',
      overwrite: true,
      onUpdate: () => place(position.year),
    });

  const enable = () => {
    axis.onpointermove = (event) => {
      if (event.pointerType !== 'mouse') return;
      const { left, width } = box.getBoundingClientRect();
      const pointed = from + ((event.clientX - left) / width) * (to - from);
      const year = Math.max(from, Math.min(now, pointed));
      moveTo(year);
      dim(event.clientX < left ? null : year);
    };
    axis.onpointerleave = () => {
      moveTo(now);
      dim(null);
    };
  };

  return {
    enable,
    disable: () => {
      axis.onpointermove = axis.onpointerleave = null;
      gsap.killTweensOf(position);
    },
    play: () => {
      const sweep = { year: from };
      reveal(from);
      gsap.to(sweep, {
        year: now,
        duration: 2.1,
        delay: 0.45,
        ease: 'power2.inOut',
        onUpdate: () => reveal(sweep.year),
        onComplete: () => {
          place(now);
          lanes.forEach((lane) => (lane.style.clipPath = ''));
          enable();
        },
      });
    },
  };
}
