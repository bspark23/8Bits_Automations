'use client';

import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

import { useAppSelector } from '@/store/hooks';
import PageHero from '@/components/shared/page-hero';
import { ActionLink } from '@/components/site/action-link';
import Reveal from '@/components/site/reveal';
import { buttonStyles, sectionNumber } from '@/lib/site-content';
import { cn } from '@/lib/utils';

const VALUE_IMAGES = [
  '/images/services/about-one-partner.png',
  '/images/services/about-designed-for-people.png',
  '/images/services/about-built-for-nigeria.png',
];

const shell =
  'mx-auto w-[min(1180px,calc(100%-48px))] 2xl:w-[min(1320px,calc(100%-80px))] min-[1920px]:w-[min(1480px,calc(100%-120px))]';
const eyebrow =
  'mb-4 block text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand-dark';
const heading =
  'font-heading text-[clamp(32px,4vw,54px)] font-semibold leading-[1.08] tracking-[-0.045em]';

export default function AboutPage() {
  const { siteContent } = useAppSelector((s) => s.content.content);
  const intro = siteContent?.about?.section1;
  const story = siteContent?.about?.story;
  const values = siteContent?.about?.values;
  const audience = siteContent?.about?.audience;

  return (
    <main>
      <PageHero
        overline={intro?.overline}
        title={intro?.title || 'We make intelligent spaces feel effortless.'}
        description={intro?.body}
        actions={
          intro?.buttons?.length ? (
            <ActionLink
              href={intro.buttons[0].href}
              target={intro.buttons[0].target}
              className={buttonStyles.primary}
            >
              {intro.buttons[0].title}
              <ArrowRight className='h-[18px] w-[18px]' />
            </ActionLink>
          ) : undefined
        }
      />

      {story ? (
        <section className='py-16 md:py-[110px]'>
          <div className={cn(shell, 'grid gap-12 md:grid-cols-[0.75fr_1.6fr] md:gap-20 lg:gap-[100px]')}>
            <div className='pt-2 md:pt-20'>
              <span className='block font-heading text-[160px] font-semibold leading-[0.8] text-brand md:text-[220px]'>
                8
              </span>
              {story.items?.[0] ? (
                <p className='mt-8 border-t border-hairline pt-4 font-heading text-[15px] font-semibold uppercase leading-[1.6] text-ink'>
                  {story.items[0].title}
                  {story.items[0].body ? (
                    <span className='mt-1 block font-sans text-[11px] font-bold normal-case tracking-normal text-muted-foreground'>
                      {story.items[0].body}
                    </span>
                  ) : null}
                </p>
              ) : null}
            </div>

            <Reveal delay={0.1}>
              {story.overline ? <span className={eyebrow}>{story.overline}</span> : null}
              <h2 className={cn(heading, 'text-ink')}>{story.title}</h2>
              <p className='mt-6 text-base leading-[1.9] text-muted-foreground'>{story.body}</p>
              {story.subtitle ? (
                <blockquote className='mt-8 border-l-[3px] border-brand pl-6 font-heading text-[20px] font-medium leading-[1.6] text-ink'>
                  {story.subtitle}
                </blockquote>
              ) : null}
            </Reveal>
          </div>
        </section>
      ) : null}

      {values?.items?.length ? (
        <section className='bg-ink py-16 text-white md:py-[110px]'>
          <div className={shell}>
            <Reveal className='mb-10 max-w-[700px] md:mb-14'>
              {values.overline ? (
                <span className='mb-4 block text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand'>
                  {values.overline}
                </span>
              ) : null}
              <h2 className={heading}>{values.title}</h2>
              {values.body ? (
                <p className='mt-5 max-w-[640px] text-base leading-[1.8] text-white/60'>
                  {values.body}
                </p>
              ) : null}
            </Reveal>

            <Reveal className='grid overflow-hidden rounded-3xl border border-white/10 md:grid-cols-3'>
              {values.items.map((value, index) => (
                <div
                  key={`${value.title}-${index}`}
                  className='group relative overflow-hidden border-b border-white/10 md:border-b-0 md:border-r md:last:border-r-0'
                >
                  <Image
                    src={VALUE_IMAGES[index % VALUE_IMAGES.length]}
                    alt={value.title}
                    fill
                    sizes='(min-width: 768px) 33vw, 100vw'
                    className='object-cover transition-transform duration-700 group-hover:scale-105'
                  />
                  <div className='absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,10,0.5)_0%,rgba(7,11,10,0.92)_100%)]' />
                  <div className='relative p-8 lg:p-10'>
                    <b className='text-[11px] font-extrabold tracking-[0.16em] text-brand'>
                      {sectionNumber(index)}
                    </b>
                    <h3 className='mb-4 mt-8 font-heading text-[22px] font-semibold'>
                      {value.title}
                    </h3>
                    <p className='text-[13px] leading-[1.8] text-white/60'>{value.body}</p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </section>
      ) : null}

      {audience?.items?.length ? (
        <section className='py-16 md:py-[110px]'>
          <div className={cn(shell, 'grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24')}>
            <Reveal>
              {audience.overline ? <span className={eyebrow}>{audience.overline}</span> : null}
              <h2 className={cn(heading, 'text-ink')}>{audience.title}</h2>
              {audience.body ? (
                <p className='mt-5 text-base leading-[1.8] text-muted-foreground'>
                  {audience.body}
                </p>
              ) : null}
            </Reveal>

            <Reveal delay={0.1} className='grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2'>
              {audience.items.map((item, index) => (
                <span
                  key={`${item.title}-${index}`}
                  className='bg-white px-5 py-6 font-heading text-[19px] font-semibold text-ink'
                >
                  {item.title}
                </span>
              ))}
            </Reveal>
          </div>
        </section>
      ) : null}

      <section className='px-3 pb-16 md:px-4 md:pb-24'>
        <Reveal
          className={cn(
            shell,
            'flex flex-col items-start justify-between gap-8 overflow-hidden rounded-[32px] bg-brand px-8 py-14 text-white md:flex-row md:items-center md:px-14 md:py-[75px]',
          )}
        >
          <h2 className='max-w-[700px] font-heading text-[clamp(32px,4.5vw,56px)] font-semibold leading-[1.08] tracking-[-0.045em]'>
            Let&apos;s make your space work smarter.
          </h2>
          <ActionLink href='/contact' className={buttonStyles.dark}>
            Plan your project
            <ArrowRight className='h-[18px] w-[18px]' />
          </ActionLink>
        </Reveal>
      </section>
    </main>
  );
}
