'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import type { Button } from '@/models/content';
import { ActionLink } from '@/components/site/action-link';
import { buttonStyles } from '@/lib/site-content';
import { cn } from '@/lib/utils';

const shell =
  'mx-auto w-[min(1180px,calc(100%-48px))] 2xl:w-[min(1320px,calc(100%-80px))] min-[1920px]:w-[min(1480px,calc(100%-120px))]';

export interface HeroSlide {
  title: string;
  body?: string;
  overline?: string;
  image: string;
  buttons?: Button[];
}

export default function HeroCarousel({
  slides,
  stat,
  interval = 7000,
}: {
  slides: HeroSlide[];
  stat?: { title: string; body: string };
  interval?: number;
}) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const go = useCallback(
    (next: number) => {
      if (!count) return;
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (paused || reduceMotion || count < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, interval);
    return () => window.clearInterval(id);
  }, [count, interval, paused, reduceMotion]);

  if (!count) return null;

  const slide = slides[index] ?? slides[0];
  const lines = slide.title
    .split('|')
    .map((line) => line.trim())
    .filter(Boolean);
  const alt = slide.title.replace(/\|/g, ' ').trim();

  return (
    <section className='px-3 pt-3 md:px-4 md:pt-4'>
      <div
        className='relative min-h-[640px] overflow-hidden rounded-[28px] bg-[#111] text-white md:rounded-[36px] lg:h-[min(770px,calc(100vh-116px))] lg:min-h-[600px] 2xl:h-[min(830px,calc(100vh-110px))]'
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-roledescription='carousel'
        aria-label='8Bits Automations highlights'
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className='absolute inset-0'
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.9, ease: 'easeOut' }}
          >
            <Image
              src={slide.image}
              alt={alt}
              fill
              priority={index === 0}
              sizes='100vw'
              className='object-cover'
            />
            <div className='absolute inset-0 bg-[linear-gradient(90deg,rgba(7,11,10,0.9)_0%,rgba(7,11,10,0.66)_42%,rgba(7,11,10,0.08)_80%),linear-gradient(0deg,rgba(7,11,10,0.5),transparent_45%)]' />
          </motion.div>
        </AnimatePresence>

        <div className='relative z-10 mx-auto flex min-h-[640px] w-[min(1180px,calc(100%-48px))] flex-col justify-center pb-36 pt-20 lg:min-h-0 lg:pb-24 2xl:w-[min(1320px,calc(100%-80px))] min-[1920px]:w-[min(1480px,calc(100%-120px))]'>
          <motion.div
            key={`content-${index}`}
            className='max-w-[800px]'
            initial='hidden'
            animate='show'
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } },
            }}
          >
            {slide.overline ? (
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
                className='mb-6 flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.19em]'
              >
                <i className='h-[2px] w-7 bg-brand' />
                {slide.overline}
              </motion.span>
            ) : null}

            <h1 className='font-heading text-[clamp(46px,7.5vw,105px)] font-semibold leading-[0.98] tracking-[-0.055em]'>
              {lines.map((line, lineIndex) => (
                <motion.span
                  key={`${line}-${lineIndex}`}
                  variants={{
                    hidden: { opacity: 0, y: 28 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
                  }}
                  className={cn('block', lineIndex > 0 && 'text-brand')}
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            {slide.body ? (
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
                }}
                className='mt-7 max-w-[630px] text-base leading-[1.75] text-white/75 md:text-[18px]'
              >
                {slide.body}
              </motion.p>
            ) : null}

            {slide.buttons?.length ? (
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
                }}
                className='mt-8 flex flex-wrap gap-3'
              >
                {slide.buttons.map((button, buttonIndex) => (
                  <ActionLink
                    key={`${button.title}-${buttonIndex}`}
                    href={button.href}
                    target={button.target}
                    className={buttonIndex === 0 ? buttonStyles.primary : buttonStyles.ghost}
                  >
                    {button.title}
                    {buttonIndex === 0 ? <ArrowRight className='h-[18px] w-[18px]' /> : null}
                  </ActionLink>
                ))}
              </motion.div>
            ) : null}
          </motion.div>
        </div>

        {count > 1 ? (
          <div className='absolute bottom-7 left-0 z-20 w-full'>
            <div className={cn(shell, 'flex items-center justify-between gap-4')}>
              <div className='flex items-center gap-2'>
                {slides.map((item, dotIndex) => (
                  <button
                    key={`${item.title}-dot`}
                    type='button'
                    onClick={() => go(dotIndex)}
                    aria-label={`Show slide ${dotIndex + 1}`}
                    aria-current={dotIndex === index}
                    className='group/dot flex h-10 cursor-pointer items-center px-0.5'
                  >
                    <span
                      className={cn(
                        'block h-[4px] rounded-full transition-all duration-300',
                        dotIndex === index
                          ? 'w-9 bg-brand'
                          : 'w-5 bg-white/30 group-hover/dot:bg-white/70',
                      )}
                    />
                  </button>
                ))}
                <span className='ml-3 text-[11px] font-bold tabular-nums tracking-[0.14em] text-white/50'>
                  {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </span>
              </div>

              <div className='flex items-center gap-2'>
                <button
                  type='button'
                  onClick={() => go(index - 1)}
                  aria-label='Previous slide'
                  className='grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-brand hover:bg-brand'
                >
                  <ArrowLeft className='h-4 w-4' />
                </button>
                <button
                  type='button'
                  onClick={() => go(index + 1)}
                  aria-label='Next slide'
                  className='grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-brand hover:bg-brand'
                >
                  <ArrowRight className='h-4 w-4' />
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {stat ? (
          <div className='absolute bottom-0 right-0 z-20 hidden items-center gap-5 rounded-tl-[28px] bg-brand px-10 py-6 text-ink lg:flex'>
            <b className='font-heading text-[46px] font-semibold leading-none'>{stat.title}</b>
            <span className='text-[12px] font-extrabold uppercase leading-[1.5] tracking-[0.06em]'>
              {stat.body}
            </span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
