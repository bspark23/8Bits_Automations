'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import useSWR from 'swr';
import { format } from 'date-fns';
import { ArrowRight } from 'lucide-react';

import { asNumber, cn } from '@/lib/utils';
import type { PostPaginatedResult } from '@/models/post';
import { SEED_POSTS } from '@/constants/blog-seed';
import { useAppSelector } from '@/store/hooks';
import PageHero from '@/components/shared/page-hero';
import Reveal from '@/components/site/reveal';
import { PLACEHOLDER_IMAGE, sectionNumber } from '@/lib/site-content';

const shell =
  'mx-auto w-[min(1180px,calc(100%-48px))] 2xl:w-[min(1320px,calc(100%-80px))] min-[1920px]:w-[min(1480px,calc(100%-120px))]';

export default function BlogPage() {
  const searchParams = useSearchParams();
  const page = asNumber(searchParams.get('page'), 1);
  const limit = asNumber(searchParams.get('limit'), 9);

  const key = useMemo(() => ['/post', { page, limit }] as const, [page, limit]);
  const { data, isLoading } = useSWR<PostPaginatedResult>(key);
  const { siteContent } = useAppSelector((s) => s.content.content);
  const intro = siteContent?.blog?.section1;

  const apiPosts = data?.posts ?? [];
  const usingSeeds = apiPosts.length === 0 && page === 1;
  const posts = usingSeeds ? SEED_POSTS : apiPosts;
  const pagination = usingSeeds ? undefined : data?.pagination;

  return (
    <main>
      <PageHero
        overline={intro?.overline}
        title={intro?.title || 'Ideas for smarter, safer spaces.'}
        description={intro?.body}
      />

      <section className='bg-surface py-16 md:py-[100px]'>
        <div className={shell}>
          {isLoading ? (
            <div className='grid gap-5 md:grid-cols-2 lg:grid-cols-3'>
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className='min-h-[340px] animate-pulse rounded-2xl border border-hairline bg-white p-7'
                >
                  <div className='h-3 w-8 bg-black/5' />
                  <div className='mt-12 h-2.5 w-24 bg-black/5' />
                  <div className='mt-5 h-6 w-4/5 bg-black/5' />
                  <div className='mt-3 h-4 w-full bg-black/5' />
                  <div className='mt-2 h-4 w-3/4 bg-black/5' />
                </div>
              ))}
            </div>
          ) : null}

          {!isLoading && posts.length === 0 ? (
            <div className='flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-hairline bg-white px-6 text-center'>
              <h2 className='font-heading text-[28px] font-semibold text-ink'>
                Articles are on the way.
              </h2>
              <p className='mt-3 max-w-[420px] text-[14px] leading-[1.8] text-muted-foreground'>
                New guidance on automation, security, power and connectivity will
                appear here as it is published.
              </p>
              <Link
                href='/contact'
                className='mt-6 inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.08em] text-brand-dark'
              >
                Talk to us
                <ArrowRight className='h-4 w-4' />
              </Link>
            </div>
          ) : null}

          {posts.length > 0 ? (
            <div className='grid gap-5 md:grid-cols-2 lg:grid-cols-3'>
              {posts.map((post, index) => (
                <Reveal key={post.id} delay={(index % 3) * 0.08}>
                  <Link
                    href={`/blog/${encodeURIComponent(post.slug)}`}
                    className='group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-white transition-all duration-300 hover:-translate-y-1'
                  >
                    <div className='relative aspect-[16/10] overflow-hidden bg-ink'>
                      <Image
                        src={post.featuredMedia?.url || PLACEHOLDER_IMAGE}
                        alt={post.featuredMedia?.alt || post.title}
                        fill
                        sizes='(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'
                        className='object-cover transition-transform duration-700 group-hover:scale-105'
                      />
                    </div>
                    <div className='flex flex-1 flex-col p-7'>
                      <div className='flex items-center justify-between gap-3'>
                        <small className='text-[10px] font-extrabold uppercase tracking-[0.15em] text-brand-dark'>
                          {post.category?.name ?? 'Article'}
                        </small>
                        <span className='font-heading text-[11px] font-semibold text-ink/35'>
                          {sectionNumber((page - 1) * limit + index)}
                        </span>
                      </div>
                      <h2 className='mb-3 mt-3.5 line-clamp-3 font-heading text-[22px] font-semibold leading-[1.25] text-ink'>
                        {post.title}
                      </h2>
                      <p className='mb-6 line-clamp-3 text-[13px] leading-[1.75] text-muted-foreground'>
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
          ) : null}

          {pagination && pagination.totalPages > 1 ? (
            <div className='mt-12 flex items-center justify-between gap-4'>
              <div className='text-[11px] uppercase tracking-[0.1em] text-muted-foreground'>
                Page {pagination.page} of {pagination.totalPages}
              </div>
              <div className='flex items-center gap-2'>
                <Link
                  className={cn(
                    'rounded-full border border-hairline bg-white px-5 py-3 text-[12px] font-bold text-ink transition-colors',
                    pagination.page <= 1
                      ? 'pointer-events-none opacity-40'
                      : 'hover:border-ink/30',
                  )}
                  href={{ pathname: '/blog', query: { page: pagination.page - 1, limit } }}
                >
                  Previous
                </Link>
                <Link
                  className={cn(
                    'rounded-full border border-hairline bg-white px-5 py-3 text-[12px] font-bold text-ink transition-colors',
                    pagination.page >= pagination.totalPages
                      ? 'pointer-events-none opacity-40'
                      : 'hover:border-ink/30',
                  )}
                  href={{ pathname: '/blog', query: { page: pagination.page + 1, limit } }}
                >
                  Next
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
