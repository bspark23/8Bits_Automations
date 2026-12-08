'use client';

import { useMemo, useState } from 'react';
import useSWR from 'swr';
import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { ArrowLeft, ArrowRight, Calendar, Clock, MessageSquare } from 'lucide-react';

import type { Post, PostComment } from '@/models/post';
import { SEED_POSTS } from '@/constants/blog-seed';
import { PostService } from '@/services/post.service';
import { useAppSelector } from '@/store/hooks';
import PageHero from '@/components/shared/page-hero';
import { ActionLink } from '@/components/site/action-link';
import Reveal from '@/components/site/reveal';
import { buttonStyles, PLACEHOLDER_IMAGE, sectionNumber } from '@/lib/site-content';
import { cn } from '@/lib/utils';

const shell =
  'mx-auto w-[min(1180px,calc(100%-48px))] 2xl:w-[min(1320px,calc(100%-80px))] min-[1920px]:w-[min(1480px,calc(100%-120px))]';
const inputClass =
  'w-full border-0 border-b border-[#cbd2ca] bg-transparent py-3.5 text-[13px] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-brand';

export default function BlogDetailsPage({ post }: { post: Post }) {
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const [commentText, setCommentText] = useState('');
  const [posting, setPosting] = useState(false);

  const { data: relatedPosts } = useSWR<Post[]>(
    post.slug ? `/post/slug/${post.slug}/related` : null,
  );

  const related =
    relatedPosts && relatedPosts.length > 0
      ? relatedPosts
      : post.id.startsWith('seed-')
        ? SEED_POSTS.filter((seed) => seed.slug !== post.slug)
        : [];

  const {
    data: comments,
    isLoading: commentsLoading,
    mutate: mutateComments,
  } = useSWR<PostComment[]>(
    post.allowComments ? `/post/${post.id}/comments` : null,
  );

  const publishedAt = useMemo(() => {
    const date = post.publishedAt || post.createdAt;
    return date ? format(new Date(date), 'MMM d, yyyy') : '';
  }, [post.createdAt, post.publishedAt]);

  const readingTime = post.stats?.readingTime ?? 0;
  const canComment = post.allowComments && isAuthenticated && !!user;

  const initials = (name?: string) => {
    const value = (name ?? '').trim();
    if (!value) return '?';
    return value
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.slice(0, 1).toUpperCase())
      .join('');
  };

  async function submitComment() {
    const content = commentText.trim();
    if (!content || !canComment) return;

    try {
      setPosting(true);
      await PostService.addComment(post.id, { content });
      setCommentText('');
      await mutateComments();
    } finally {
      setPosting(false);
    }
  }

  return (
    <main>
      <PageHero
        overline={post.category?.name || 'Article'}
        title={post.title}
        description={post.excerpt}
        actions={
          <ActionLink href='/blog' className={buttonStyles.ghost}>
            <ArrowLeft className='h-4 w-4' />
            Back to blog
          </ActionLink>
        }
      />

      <section className='py-14 md:py-20'>
        <div className={shell}>
          <div className='relative aspect-[16/8] overflow-hidden rounded-3xl bg-ink'>
            <Image
              src={post.featuredMedia?.url || PLACEHOLDER_IMAGE}
              alt={post.featuredMedia?.alt || post.title}
              fill
              priority
              sizes='(min-width: 1920px) 1480px, (min-width: 1536px) 1320px, (min-width: 1180px) 1180px, 100vw'
              className='object-cover'
            />
          </div>

          <div className='mx-auto mt-10 max-w-[780px] md:mt-14'>
            <div className='flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-hairline pb-5 text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground'>
              {post.author?.name ? <span>By {post.author.name}</span> : null}
              {publishedAt ? (
                <span className='inline-flex items-center gap-2'>
                  <Calendar className='h-3.5 w-3.5' />
                  {publishedAt}
                </span>
              ) : null}
              {readingTime ? (
                <span className='inline-flex items-center gap-2'>
                  <Clock className='h-3.5 w-3.5' />
                  {readingTime} min read
                </span>
              ) : null}
            </div>

            <div
              className='article-content mt-8'
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </div>
      </section>

      {post.allowComments ? (
        <section className='bg-surface py-14 md:py-20'>
          <div className={cn(shell, 'mx-auto max-w-[780px]')}>
            <div className='flex items-center justify-between gap-4 border-b border-hairline pb-5'>
              <h2 className='font-heading text-[26px] font-semibold text-ink'>Comments</h2>
              <span className='inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground'>
                <MessageSquare className='h-4 w-4' />
                {(comments ?? []).length}
              </span>
            </div>

            {!isAuthenticated ? (
              <div className='mt-6 rounded-2xl border border-hairline bg-white p-6'>
                <p className='text-[14px] text-muted-foreground'>
                  Sign in to join the conversation.
                </p>
                <ActionLink href='/admin' className={cn(buttonStyles.dark, 'mt-4')}>
                  Sign in
                  <ArrowRight className='h-[18px] w-[18px]' />
                </ActionLink>
              </div>
            ) : (
              <div className='mt-6 rounded-2xl border border-hairline bg-white p-6'>
                <label className='block text-[11px] font-extrabold uppercase tracking-[0.08em] text-ink'>
                  Add a comment
                </label>
                <textarea
                  value={commentText}
                  onChange={(event) => setCommentText(event.target.value)}
                  placeholder='Write your comment…'
                  rows={4}
                  className={cn(inputClass, 'mt-2 resize-y')}
                />
                <div className='mt-4 flex justify-end'>
                  <button
                    type='button'
                    className={cn(buttonStyles.dark, 'disabled:opacity-50')}
                    disabled={!commentText.trim() || posting || !canComment}
                    onClick={submitComment}
                  >
                    {posting ? 'Posting…' : 'Post comment'}
                  </button>
                </div>
              </div>
            )}

            {commentsLoading ? (
              <p className='mt-6 text-[13px] text-muted-foreground'>Loading comments…</p>
            ) : null}

            {!commentsLoading && (comments ?? []).length === 0 ? (
              <p className='mt-6 text-[13px] text-muted-foreground'>
                No comments yet. Be the first to leave one.
              </p>
            ) : null}

            {(comments ?? []).length ? (
              <div className='mt-6 space-y-3'>
                {(comments ?? []).map((comment) => (
                  <div
                    key={comment.id}
                    className='flex gap-4 rounded-2xl border border-hairline bg-white p-5'
                  >
                    <span className='grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-soft text-[11px] font-extrabold text-brand-dark'>
                      {initials(comment.author?.name)}
                    </span>
                    <div className='min-w-0'>
                      <div className='flex flex-wrap items-center gap-3'>
                        <b className='text-[13px] font-bold text-ink'>
                          {comment.author?.name ?? 'Guest'}
                        </b>
                        <span className='text-[11px] text-muted-foreground'>
                          {comment.createdAt
                            ? format(new Date(comment.createdAt), 'MMM d, yyyy')
                            : ''}
                        </span>
                      </div>
                      <p className='mt-2 whitespace-pre-wrap text-[14px] leading-[1.75] text-muted-foreground'>
                        {comment.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {related.length ? (
        <section className='py-14 md:py-[100px]'>
          <div className={shell}>
            <div className='mb-8 flex flex-wrap items-end justify-between gap-4'>
              <h2 className='font-heading text-[28px] font-semibold tracking-[-0.03em] text-ink'>
                Related posts
              </h2>
              <Link
                href='/blog'
                className='inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.08em] text-brand-dark'
              >
                See all
                <ArrowRight className='h-4 w-4' />
              </Link>
            </div>

            <div className='grid gap-5 md:grid-cols-3'>
              {related.slice(0, 3).map((item, index) => (
                <Reveal key={item.id} delay={index * 0.08}>
                  <Link
                    href={`/blog/${encodeURIComponent(item.slug)}`}
                    className='group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-white transition-all duration-300 hover:-translate-y-1'
                  >
                    <div className='relative aspect-[16/9] overflow-hidden bg-ink'>
                      <Image
                        src={item.featuredMedia?.url || PLACEHOLDER_IMAGE}
                        alt={item.featuredMedia?.alt || item.title}
                        fill
                        sizes='(min-width: 768px) 33vw, 100vw'
                        className='object-cover transition-transform duration-700 group-hover:scale-105'
                      />
                    </div>
                    <div className='flex flex-1 flex-col p-7'>
                      <div className='flex items-center justify-between gap-3'>
                        <small className='text-[10px] font-extrabold uppercase tracking-[0.15em] text-brand-dark'>
                          {item.category?.name ?? 'Article'}
                        </small>
                        <span className='font-heading text-[11px] font-semibold text-ink/35'>
                          {sectionNumber(index)}
                        </span>
                      </div>
                      <h3 className='mb-3 mt-3 line-clamp-2 font-heading text-[21px] font-semibold leading-[1.25] text-ink'>
                        {item.title}
                      </h3>
                      <p className='mb-5 line-clamp-3 text-[13px] leading-[1.75] text-muted-foreground'>
                        {item.excerpt}
                      </p>
                      <b className='mt-auto flex items-center gap-2 text-[11px] uppercase tracking-[0.08em] text-brand-dark'>
                        Read article
                        <ArrowRight className='h-4 w-4' />
                      </b>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
