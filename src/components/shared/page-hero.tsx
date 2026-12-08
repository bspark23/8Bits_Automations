import type { ReactNode } from 'react';

export default function PageHero({
  overline,
  title,
  description,
  actions,
  children,
}: {
  overline?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  const lines = title
    .split('|')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <section className='px-3 pt-3 md:px-4 md:pt-4'>
      <div className='relative overflow-hidden rounded-[28px] bg-ink py-[85px] text-white md:rounded-[36px] md:py-[110px]'>
        <span
          aria-hidden
          className='pointer-events-none absolute right-[4%] top-[-212px] select-none font-heading text-[420px] font-semibold leading-none text-brand/[0.05] md:top-[-236px] md:text-[600px]'
        >
          8
        </span>
        <div className='relative z-10 mx-auto w-[min(1180px,calc(100%-48px))] 2xl:w-[min(1320px,calc(100%-80px))] min-[1920px]:w-[min(1480px,calc(100%-120px))]'>
          {overline ? (
            <span className='hero-rise mb-6 flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.19em]'>
              <i className='h-[2px] w-7 bg-brand' />
              {overline}
            </span>
          ) : null}
          <h1 className='hero-rise max-w-[870px] font-heading text-[clamp(42px,7vw,88px)] font-semibold leading-[0.98] tracking-[-0.055em] [animation-delay:80ms]'>
            {lines.map((line, index) => (
              <span key={`${line}-${index}`} className='block'>
                {line}
              </span>
            ))}
          </h1>
          {description ? (
            <p className='hero-rise mt-7 max-w-[680px] text-[15px] leading-8 text-white/60 [animation-delay:160ms] md:text-[17px]'>
              {description}
            </p>
          ) : null}
          {actions ? (
            <div className='hero-rise mt-8 flex flex-wrap gap-3 [animation-delay:240ms]'>
              {actions}
            </div>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  );
}
