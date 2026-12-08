'use client';

import Link from 'next/link';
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
                className='group grid grid-cols-[64px_1fr] items-center gap-5 border-b border-hairline px-5 py-8 transition-colors duration-200 hover:bg-surface sm:grid-cols-[80px_50px_1fr] sm:px-8'
              >
                <span className='grid h-[58px] w-[58px] place-items-center rounded-full bg-brand-soft text-brand-dark transition-colors group-hover:bg-brand group-hover:text-white sm:h-[66px] sm:w-[66px]'>
                  <ServiceIcon
                    slug={slug}
                    className='h-7 w-7'
                    title={section.title}
                  />
                </span>
                <span className='hidden text-[11px] tracking-[0.14em] text-muted-foreground sm:block'>
                  {sectionNumber(index)}
                </span>
                <div className='min-w-0'>
                  <h2 className='mb-2 font-heading text-[22px] font-semibold text-ink sm:text-[27px]'>
                    {section.title}
                  </h2>
                  <p className='max-w-[750px] text-[13px] leading-[1.7] text-muted-foreground'>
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
