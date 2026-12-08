'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { useAppSelector } from '@/store/hooks';
import PageHero from '@/components/shared/page-hero';
import ServiceIcon from '@/components/site/service-icon';
import { ActionLink } from '@/components/site/action-link';
import Reveal from '@/components/site/reveal';
import {
  buttonStyles,
  getServiceEntries,
  sectionNumber,
  serviceImage,
} from '@/lib/site-content';
import { cn } from '@/lib/utils';

const shell =
  'mx-auto w-[min(1180px,calc(100%-48px))] 2xl:w-[min(1320px,calc(100%-80px))] min-[1920px]:w-[min(1480px,calc(100%-120px))]';

export default function ServicesPage() {
  const { siteContent } = useAppSelector((s) => s.content.content);
  const intro = siteContent?.services?.section1;
  const services = getServiceEntries(siteContent);

  return (
    <main>
      <PageHero
        overline={intro?.overline}
        title={intro?.title || 'Five disciplines.|One expert partner.'}
        description={intro?.body}
        actions={
          intro?.buttons?.length ? (
            <>
              {intro.buttons.map((button, index) => (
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

      <section className='py-16 md:py-24'>
        <Reveal className={shell}>
          <div className='overflow-hidden rounded-3xl border border-hairline bg-white'>
            {services.map(({ slug, section, index }) => (
              <Link
                key={slug}
                href={`/services/${slug}`}
                className='group relative grid grid-cols-[64px_1fr] items-center gap-5 overflow-hidden border-b border-hairline px-5 py-10 text-white sm:grid-cols-[80px_50px_1fr] sm:px-8'
              >
                <Image
                  src={serviceImage(slug, section.image)}
                  alt={section.title}
                  fill
                  sizes='(min-width: 1024px) 1180px, 100vw'
                  className='object-cover transition-transform duration-700 group-hover:scale-105'
                />
                <div className='absolute inset-0 bg-[linear-gradient(90deg,rgba(7,11,10,0.9)_0%,rgba(7,11,10,0.6)_55%,rgba(7,11,10,0.25)_100%)]' />
                <span className='relative grid h-[58px] w-[58px] place-items-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors group-hover:bg-brand sm:h-[66px] sm:w-[66px]'>
                  <ServiceIcon
                    slug={slug}
                    className='h-7 w-7'
                    title={section.title}
                  />
                </span>
                <span className='relative hidden text-[11px] tracking-[0.14em] text-white/50 sm:block'>
                  {sectionNumber(index)}
                </span>
                <div className='relative min-w-0'>
                  <h2 className='mb-2 font-heading text-[22px] font-semibold sm:text-[27px]'>
                    {section.title}
                  </h2>
                  <p className='max-w-[750px] text-[13px] leading-[1.7] text-white/70'>
                    {section.subtitle}
                  </p>
                </div>
              </Link>
            ))}

            <div className='flex flex-col items-start justify-between gap-6 bg-surface px-6 py-10 md:flex-row md:items-center md:px-10 md:py-12'>
              <div>
                <span className='mb-3 block text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand-dark'>
                  Not sure where to start?
                </span>
                <h2 className='font-heading text-[26px] font-semibold tracking-[-0.03em] text-ink md:text-[32px]'>
                  Tell us about your space and we will map the system.
                </h2>
              </div>
              <ActionLink href='/contact' className={cn(buttonStyles.dark, 'shrink-0')}>
                Plan your project
                <ArrowRight className='h-[18px] w-[18px]' />
              </ActionLink>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
