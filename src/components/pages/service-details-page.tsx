'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

import type { Section } from '@/models/content';
import { useAppSelector } from '@/store/hooks';
import PageHero from '@/components/shared/page-hero';
import ServiceIcon from '@/components/site/service-icon';
import { ActionLink } from '@/components/site/action-link';
import Reveal from '@/components/site/reveal';
import {
  PLACEHOLDER_IMAGE,
  buttonStyles,
  findService,
  getServiceEntries,
  sectionNumber,
} from '@/lib/site-content';
import { cn } from '@/lib/utils';

const shell =
  'mx-auto w-[min(1180px,calc(100%-48px))] 2xl:w-[min(1320px,calc(100%-80px))] min-[1920px]:w-[min(1480px,calc(100%-120px))]';

export default function ServiceDetailsPage({
  slug,
  initialSection,
}: {
  slug: string;
  initialSection?: Section;
}) {
  const { siteContent } = useAppSelector((s) => s.content.content);
  const entry = findService(siteContent, slug);
  const section = entry?.section ?? initialSection;

  if (!section) return null;

  const related = getServiceEntries(siteContent)
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <main>
      <PageHero
        overline={section.overline ? `Service ${section.overline}` : 'Service'}
        title={section.title}
        description={section.subtitle}
        actions={
          section.buttons?.length ? (
            <>
              {section.buttons.map((button, index) => (
                <ActionLink
                  key={`${button.title}-${index}`}
                  href={button.href}
                  target={button.target}
                  className={
                    index === 0 ? buttonStyles.primary : buttonStyles.ghost
                  }
                >
                  {button.title}
                  {index === 0 ? <ArrowRight className='h-[18px] w-[18px]' /> : null}
                </ActionLink>
              ))}
            </>
          ) : undefined
        }
      />

      <section className='py-16 md:py-[110px]'>
        <div className={cn(shell, 'grid items-center gap-12 lg:grid-cols-[0.8fr_1.3fr] lg:gap-24')}>
          <Reveal className='relative h-[360px] overflow-hidden rounded-3xl bg-ink md:h-[450px]'>
            <Image
              src={section.image || PLACEHOLDER_IMAGE}
              alt={section.title}
              fill
              sizes='(min-width: 1024px) 40vw, 100vw'
              className='object-cover'
            />
            <span className='absolute left-0 top-0 grid h-16 w-16 place-items-center rounded-br-3xl bg-brand text-white'>
              <ServiceIcon slug={slug} className='h-7 w-7' title={section.title} />
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <span className='mb-4 block text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand-dark'>
              The solution
            </span>
            <h2 className='font-heading text-[clamp(32px,3.6vw,48px)] font-semibold leading-[1.1] tracking-[-0.04em] text-ink'>
              {section.title}
            </h2>
            <p className='mt-5 text-[15px] leading-[1.9] text-muted-foreground'>
              {section.body}
            </p>

            {section.items?.length ? (
              <ul className='mt-6 border-t border-hairline'>
                {section.items.map((item, index) => (
                  <li
                    key={`${item.title}-${index}`}
                    className='flex gap-3 border-b border-hairline py-4'
                  >
                    <Check className='mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-dark' />
                    <div>
                      <b className='text-[13px] font-bold text-ink'>{item.title}</b>
                      {item.body ? (
                        <p className='mt-1 text-[13px] leading-[1.7] text-muted-foreground'>
                          {item.body}
                        </p>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            ) : null}

            {section.buttons?.length ? (
              <div className='mt-8 flex flex-wrap gap-3'>
                {section.buttons.map((button, index) => (
                  <ActionLink
                    key={`cta-${button.title}-${index}`}
                    href={button.href}
                    target={button.target}
                    className={index === 0 ? buttonStyles.dark : buttonStyles.outline}
                  >
                    {button.title}
                    <ArrowRight className='h-[18px] w-[18px]' />
                  </ActionLink>
                ))}
              </div>
            ) : null}
          </Reveal>
        </div>
      </section>

      {related.length ? (
        <section className='bg-surface py-16 md:py-[110px]'>
          <div className={shell}>
            <Reveal className='mb-9 flex flex-wrap items-end justify-between gap-4'>
              <h2 className='font-heading text-[28px] font-semibold tracking-[-0.03em] text-ink md:text-[36px]'>
                Related solutions
              </h2>
              <Link
                href='/services'
                className='inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.08em] text-brand-dark'
              >
                All services
                <ArrowRight className='h-4 w-4' />
              </Link>
            </Reveal>

            <Reveal className='grid gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline md:grid-cols-3'>
              {related.map(({ slug: relatedSlug, section: relatedSection, index }) => (
                <Link
                  key={relatedSlug}
                  href={`/services/${relatedSlug}`}
                  className='group flex min-h-[280px] flex-col bg-white p-7 transition-colors hover:bg-ink hover:text-white'
                >
                  <span className='mb-7 grid h-12 w-12 place-items-center rounded-full bg-surface text-brand-dark transition-colors group-hover:bg-brand group-hover:text-white'>
                    <ServiceIcon
                      slug={relatedSlug}
                      className='h-6 w-6'
                      title={relatedSection.title}
                    />
                  </span>
                  <span className='text-[10px] tracking-[0.18em] text-ink/40 group-hover:text-white/40'>
                    {sectionNumber(index)}
                  </span>
                  <h3 className='mb-3 mt-3 font-heading text-[21px] font-semibold leading-[1.25]'>
                    {relatedSection.title}
                  </h3>
                  <p className='mb-5 text-[13px] leading-[1.7] text-muted-foreground transition-colors group-hover:text-white/60'>
                    {relatedSection.subtitle}
                  </p>
                  <b className='mt-auto flex items-center gap-2 text-[11px] uppercase tracking-[0.08em] text-brand-dark group-hover:text-brand'>
                    Discover solution
                    <ArrowRight className='h-4 w-4' />
                  </b>
                </Link>
              ))}
            </Reveal>
          </div>
        </section>
      ) : null}
    </main>
  );
}
