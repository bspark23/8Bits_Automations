import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import type { Section } from '@/models/content';
import PageHero from '@/components/shared/page-hero';
import Reveal from '@/components/site/reveal';
import { sectionNumber } from '@/lib/site-content';
import { cn } from '@/lib/utils';

const shell =
  'mx-auto w-[min(1180px,calc(100%-48px))] 2xl:w-[min(1320px,calc(100%-80px))] min-[1920px]:w-[min(1480px,calc(100%-120px))]';

export default function LegalPageTemplate({
  intro,
  policies,
  contactLabel = 'Ask a question',
}: {
  intro?: Section;
  policies?: Section;
  contactLabel?: string;
}) {
  const items = policies?.items ?? [];

  return (
    <main>
      <PageHero
        overline={intro?.overline}
        title={intro?.title || 'Legal'}
        description={intro?.body}
      />

      <section className='py-16 md:py-[100px]'>
        <div className={cn(shell, 'grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24')}>
          <div>
            <div className='rounded-2xl bg-surface p-6 lg:sticky lg:top-28'>
              {policies?.title ? (
                <h2 className='font-heading text-[24px] font-semibold tracking-[-0.03em] text-ink'>
                  {policies.title}
                </h2>
              ) : null}
              {policies?.body ? (
                <p className='mt-4 text-[14px] leading-[1.8] text-muted-foreground'>
                  {policies.body}
                </p>
              ) : null}
              <Link
                href='/contact'
                className='mt-6 inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.08em] text-brand-dark'
              >
                {contactLabel}
                <ArrowRight className='h-4 w-4' />
              </Link>
            </div>
          </div>

          <Reveal className='overflow-hidden rounded-2xl border border-hairline bg-white px-6'>
            {items.map((item, index) => (
              <div
                key={`${item.title}-${index}`}
                className='border-b border-hairline py-7 last:border-b-0'
              >
                <div className='flex gap-4'>
                  <b className='pt-1 font-heading text-[11px] font-semibold text-brand-dark'>
                    {sectionNumber(index)}
                  </b>
                  <div>
                    <h3 className='font-heading text-[19px] font-semibold text-ink'>
                      {item.title}
                    </h3>
                    <p className='mt-3 text-[14px] leading-[1.85] text-muted-foreground'>
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </main>
  );
}
