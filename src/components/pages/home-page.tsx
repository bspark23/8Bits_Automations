'use client';

import useSWR from 'swr';
import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { ArrowRight, Check } from 'lucide-react';

import type { PostPaginatedResult } from '@/models/post';
import { SEED_POSTS } from '@/constants/blog-seed';
import { useAppSelector } from '@/store/hooks';
import { ActionLink } from '@/components/site/action-link';
import HeroCarousel, { type HeroSlide } from '@/components/site/hero-carousel';
import Reveal from '@/components/site/reveal';
import ServiceIcon from '@/components/site/service-icon';
import {
  PLACEHOLDER_IMAGE,
  buttonStyles,
  getServiceEntries,
  sectionNumber,
  serviceImage,
} from '@/lib/site-content';
import { cn } from '@/lib/utils';

const shell =
  'mx-auto w-[min(1180px,calc(100%-48px))] 2xl:w-[min(1320px,calc(100%-80px))] min-[1920px]:w-[min(1480px,calc(100%-120px))]';
const eyebrow =
  'mb-4 block text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand-dark';
const heading =
  'font-heading text-[clamp(36px,4.5vw,60px)] font-semibold leading-[1.08] tracking-[-0.045em] text-ink';

const PROCESS_IMAGES = [
  '/images/process/inspect.png',
  '/images/process/design.png',
  '/images/process/install.png',
  '/images/process/handover.png',
];

export default function HomePage() {
  const { siteContent } = useAppSelector((s) => s.content.content);
  const home = siteContent?.home;
  const hero = home?.hero;
  const strip = home?.strip;
  const servicesHeading = home?.services;
  const story = home?.story;
  const process = home?.process;
  const packages = home?.packages;
  const insights = home?.insights;
  const cta = home?.cta;

  const services = getServiceEntries(siteContent);

  const { data: latestPosts } = useSWR<PostPaginatedResult>([
    '/post',
    { page: 1, limit: 3 },
  ]);
  const posts = (
    latestPosts?.posts?.length ? latestPosts.posts : SEED_POSTS
  ).slice(0, 3);

  const heroItems = hero?.items ?? [];
  const heroSlides: HeroSlide[] = heroItems
    .filter((item) => Boolean(item.image))
    .map((item) => ({
      overline: item.subtitle ?? hero?.overline,
      title: item.title,
      body: item.body,
      image: item.image as string,
      buttons: item.buttons,
    }));

  const fallbackSlide: HeroSlide = {
    overline: hero?.overline,
    title: hero?.title || 'One system.|Infinite control.',
    body: hero?.body,
    image: hero?.image || PLACEHOLDER_IMAGE,
    buttons: hero?.buttons,
  };

  const heroStat = heroItems.find((item) => !item.image && item.title && item.body);
  const storyBadge = story?.items?.[0];

  return (
    <main>
      <HeroCarousel
        slides={heroSlides.length ? heroSlides : [fallbackSlide]}
        stat={heroStat ? { title: heroStat.title, body: heroStat.body } : undefined}
      />

      {/* Intro strip */}
      {strip?.items?.length ? (
        <section className='border-b border-hairline'>
          <div
            className={cn(
              shell,
              'flex min-h-[88px] flex-wrap items-center justify-center gap-x-6 gap-y-3 py-5 text-center font-heading text-[12px] font-bold uppercase tracking-[0.12em] text-ink',
            )}
          >
            {strip.items.map((item, index) => (
              <span key={`${item.title}-${index}`} className='contents'>
                {index > 0 ? (
                  <i className='h-[5px] w-[5px] rotate-45 bg-brand' />
                ) : null}
                <span>{item.title}</span>
              </span>
            ))}
          </div>
        </section>
      ) : null}

      {/* Services */}
      {services.length ? (
        <section className='py-20 md:py-[115px]'>
          <div className={shell}>
            <Reveal className='mb-10 max-w-[700px] md:mb-14'>
              {servicesHeading?.overline ? (
                <span className={eyebrow}>{servicesHeading.overline}</span>
              ) : null}
              <h2 className={heading}>{servicesHeading?.title}</h2>
              {servicesHeading?.body ? (
                <p className='mt-5 max-w-[640px] text-base leading-[1.8] text-muted-foreground'>
                  {servicesHeading.body}
                </p>
              ) : null}
            </Reveal>

            <Reveal>
              <div className='grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-5'>
                {services.map(({ slug, section, index }) => (
                  <Link
                    key={slug}
                    href={`/services/${slug}`}
                    className='group relative flex min-h-[380px] flex-col overflow-hidden px-6 py-8 text-white'
                  >
                    <Image
                      src={serviceImage(slug, section.image)}
                      alt={section.title}
                      fill
                      sizes='(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw'
                      className='object-cover transition-transform duration-700 group-hover:scale-105'
                    />
                    <div className='absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,10,0.18)_0%,rgba(7,11,10,0.58)_55%,rgba(7,11,10,0.92)_100%)]' />
                    <div className='relative flex flex-1 flex-col'>
                      <span className='mb-9 grid h-[55px] w-[55px] place-items-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors group-hover:bg-brand'>
                        <ServiceIcon slug={slug} className='h-7 w-7' title={section.title} />
                      </span>
                      <span className='text-[10px] tracking-[0.18em] text-white/50'>
                        {sectionNumber(index)}
                      </span>
                      <h3 className='mb-3.5 mt-4 font-heading text-[21px] font-semibold leading-[1.25]'>
                        {section.title}
                      </h3>
                      <p className='mb-6 text-[13px] leading-[1.75] text-white/70'>
                        {section.subtitle}
                      </p>
                      <b className='mt-auto flex items-center gap-2 text-[11px] uppercase tracking-[0.08em] text-brand'>
                        Discover solution
                        <ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-0.5' />
                      </b>
                    </div>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Story */}
      <section className='overflow-hidden bg-ink py-20 text-white md:py-[120px]'>
        <div className={cn(shell, 'grid items-center gap-12 lg:grid-cols-2 lg:gap-[90px]')}>
          <Reveal className='relative h-[420px] lg:h-[620px]'>
            <div className='relative h-full overflow-hidden rounded-3xl'>
              <Image
                src={story?.image || PLACEHOLDER_IMAGE}
                alt={story?.title || 'Smart home installation by 8Bits Automations'}
                fill
                sizes='(min-width: 1024px) 50vw, 100vw'
                className='object-cover saturate-[0.75]'
              />
            </div>
            {storyBadge ? (
              <div className='absolute -bottom-6 right-0 flex items-center gap-3.5 rounded-2xl bg-brand px-7 py-6 text-ink lg:-right-11 lg:-bottom-[30px]'>
                <b className='font-heading text-[34px] font-semibold leading-none'>
                  {storyBadge.title}
                </b>
                <span className='border-l border-black/25 pl-3.5 text-[10px] font-extrabold uppercase leading-[1.6]'>
                  {storyBadge.body}
                </span>
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={0.1}>
            {story?.overline ? (
              <span className='mb-4 block text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand'>
                {story.overline}
              </span>
            ) : null}
            <h2 className='font-heading text-[clamp(34px,4vw,54px)] font-semibold leading-[1.08] tracking-[-0.045em]'>
              {story?.title}
            </h2>
            {story?.body ? (
              <p className='mt-6 text-base leading-[1.9] text-white/60'>{story.body}</p>
            ) : null}
            {story?.subtitle ? (
              <blockquote className='my-9 border-l-[3px] border-brand pl-6 font-heading text-[20px] font-medium leading-[1.6] text-white'>
                {story.subtitle}
              </blockquote>
            ) : null}
            {story?.buttons?.[0] ? (
              <ActionLink
                href={story.buttons[0].href}
                target={story.buttons[0].target}
                className={buttonStyles.primary}
              >
                {story.buttons[0].title}
                <ArrowRight className='h-[18px] w-[18px]' />
              </ActionLink>
            ) : null}
          </Reveal>
        </div>
      </section>

      {/* Process */}
      {process?.items?.length ? (
        <section className='bg-surface py-20 md:py-[115px]'>
          <div className={shell}>
            <Reveal className='mb-10 max-w-[700px] md:mb-14'>
              {process.overline ? <span className={eyebrow}>{process.overline}</span> : null}
              <h2 className={heading}>{process.title}</h2>
              {process.body ? (
                <p className='mt-5 max-w-[640px] text-base leading-[1.8] text-muted-foreground'>
                  {process.body}
                </p>
              ) : null}
            </Reveal>

            <Reveal className='grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0'>
              {process.items.map((step, index) => (
                <div key={`${step.title}-${index}`} className='lg:pr-9'>
                  <div className='relative mb-7 aspect-[4/3] overflow-hidden rounded-2xl bg-ink'>
                    <Image
                      src={step.image ?? PROCESS_IMAGES[index % PROCESS_IMAGES.length]}
                      alt={step.title}
                      fill
                      sizes='(min-width: 1024px) 22vw, (min-width: 640px) 50vw, 100vw'
                      className='object-cover'
                    />
                  </div>
                  <b className='font-heading text-[13px] font-semibold text-brand-dark'>
                    {step.subtitle ?? sectionNumber(index)}
                  </b>
                  <span className='relative my-6 block h-px w-full bg-[#cfd6ce]'>
                    <i className='absolute -top-1 left-0 h-[9px] w-[9px] rotate-45 bg-brand' />
                  </span>
                  <h3 className='mb-3.5 font-heading text-[20px] font-semibold text-ink'>
                    {step.title}
                  </h3>
                  <p className='text-[13px] leading-[1.8] text-muted-foreground'>{step.body}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Packages */}
      {packages?.items?.length ? (
        <section className='py-20 md:py-[115px]'>
          <div className={shell}>
            <Reveal className='mb-10 max-w-[700px] md:mb-14'>
              {packages.overline ? <span className={eyebrow}>{packages.overline}</span> : null}
              <h2 className={heading}>{packages.title}</h2>
              {packages.body ? (
                <p className='mt-5 max-w-[640px] text-base leading-[1.8] text-muted-foreground'>
                  {packages.body}
                </p>
              ) : null}
            </Reveal>

            <div className='grid items-center gap-6 lg:grid-cols-3'>
              {packages.items.map((pack, index) => {
                const featured = index === 1;
                const button = pack.buttons?.[0] ?? pack.button;
                return (
                  <Reveal key={`${pack.title}-${index}`} delay={index * 0.08}>
                    <div
                      className={cn(
                        'relative overflow-hidden rounded-3xl border border-hairline bg-white',
                        featured
                          ? 'border-t-4 border-t-brand py-12 lg:py-[55px]'
                          : 'py-9',
                        'px-9',
                      )}
                    >
                      {featured ? (
                        <span className='absolute right-6 top-0 rounded-b-xl bg-brand px-3 py-2 text-[9px] font-extrabold uppercase tracking-[0.1em] text-white'>
                          Most popular
                        </span>
                      ) : null}
                      <small className='text-[10px] font-extrabold uppercase tracking-[0.17em] text-brand-dark'>
                        {pack.title}
                      </small>
                      <div className='my-5 flex flex-col'>
                        <span className='text-[11px] text-muted-foreground'>From</span>
                        <b className='font-heading text-[37px] font-semibold tracking-[-0.04em] text-ink'>
                          {pack.subtitle}
                        </b>
                      </div>
                      <p className='min-h-[48px] text-[13px] leading-[1.7] text-muted-foreground'>
                        {pack.body}
                      </p>
                      <ul className='my-5 border-y border-hairline py-5'>
                        {(pack.features ?? []).map((feature) => (
                          <li
                            key={feature}
                            className='my-3.5 flex items-center gap-2.5 text-[12px] font-semibold text-ink'
                          >
                            <Check className='h-[18px] w-[18px] shrink-0 text-brand-dark' />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      {button ? (
                        <ActionLink
                          href={button.href}
                          target={button.target}
                          className={cn(
                            featured ? buttonStyles.primary : buttonStyles.dark,
                            'w-full',
                          )}
                        >
                          {button.title}
                          <ArrowRight className='h-[18px] w-[18px]' />
                        </ActionLink>
                      ) : null}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* Insights */}
      <section className='bg-surface py-20 md:py-[115px]'>
        <div className={shell}>
          <Reveal className='mb-10 max-w-[700px] md:mb-14'>
            {insights?.overline ? <span className={eyebrow}>{insights.overline}</span> : null}
            <h2 className={heading}>{insights?.title}</h2>
          </Reveal>

          <div className='grid gap-5 md:grid-cols-3'>
            {posts.map((post, index) => (
              <Reveal key={post.id} delay={index * 0.08}>
                <Link
                  href={`/blog/${encodeURIComponent(post.slug)}`}
                  className='group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-white transition-all duration-300 hover:-translate-y-1'
                >
                  <div className='relative aspect-[16/10] overflow-hidden bg-ink'>
                    <Image
                      src={post.featuredMedia?.url || PLACEHOLDER_IMAGE}
                      alt={post.featuredMedia?.alt || post.title}
                      fill
                      sizes='(min-width: 768px) 33vw, 100vw'
                      className='object-cover transition-transform duration-700 group-hover:scale-105'
                    />
                  </div>
                  <div className='flex flex-1 flex-col p-7'>
                    <div className='flex items-center justify-between gap-3'>
                      <small className='text-[10px] font-extrabold uppercase tracking-[0.15em] text-brand-dark'>
                        {post.category?.name ?? 'Article'}
                      </small>
                      <span className='font-heading text-[11px] font-semibold text-ink/35'>
                        {sectionNumber(index)}
                      </span>
                    </div>
                    <h3 className='mb-3 mt-3.5 line-clamp-2 font-heading text-[22px] font-semibold leading-[1.25] text-ink'>
                      {post.title}
                    </h3>
                    <p className='mb-6 line-clamp-2 text-[13px] leading-[1.75] text-muted-foreground'>
                      {post.excerpt}
                    </p>
                    <div className='mt-auto flex items-center justify-between gap-3 border-t border-hairline pt-4 text-[10px] uppercase tracking-[0.08em] text-muted-foreground'>
                      <span>
                        {post.publishedAt || post.createdAt
                          ? format(new Date(post.publishedAt || post.createdAt), 'MMM d, yyyy')
                          : ''}
                      </span>
                      <b className='flex items-center gap-2 font-extrabold text-brand-dark'>
                        Read article
                        <ArrowRight className='h-4 w-4' />
                      </b>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className='px-3 pb-16 md:px-4 md:pb-24'>
        <Reveal className={cn(shell, 'overflow-hidden rounded-[32px] bg-brand px-8 py-14 text-white md:px-14 md:py-[75px]')}>
          <div className='flex flex-col items-start justify-between gap-8 md:flex-row md:items-center'>
            <div>
              {cta?.overline ? (
                <span className='mb-4 block text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/70'>
                  {cta.overline}
                </span>
              ) : null}
              <h2 className='max-w-[700px] font-heading text-[clamp(34px,4.5vw,60px)] font-semibold leading-[1.08] tracking-[-0.045em]'>
                {cta?.title}
              </h2>
            </div>
            {cta?.buttons?.[0] ? (
              <ActionLink
                href={cta.buttons[0].href}
                target={cta.buttons[0].target}
                className={buttonStyles.dark}
              >
                {cta.buttons[0].title}
                <ArrowRight className='h-[18px] w-[18px]' />
              </ActionLink>
            ) : null}
          </div>
        </Reveal>
      </section>
    </main>
  );
}
