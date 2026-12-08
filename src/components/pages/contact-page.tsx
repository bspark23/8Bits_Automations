'use client';

import { useState } from 'react';
import { ArrowRight, Check, Clock, Mail, MapPin, Phone } from 'lucide-react';

import { useAppSelector } from '@/store/hooks';
import { SubscriberService } from '@/services/subscriber.service';
import PageHero from '@/components/shared/page-hero';
import { ActionLink } from '@/components/site/action-link';
import Reveal from '@/components/site/reveal';
import { buttonStyles, getServiceEntries } from '@/lib/site-content';
import { cn } from '@/lib/utils';

const shell =
  'mx-auto w-[min(1180px,calc(100%-48px))] 2xl:w-[min(1320px,calc(100%-80px))] min-[1920px]:w-[min(1480px,calc(100%-120px))]';
const eyebrow =
  'mb-4 block text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand-dark';
const heading =
  'font-heading text-[clamp(30px,3.6vw,46px)] font-semibold leading-[1.1] tracking-[-0.04em] text-ink';
const inputClass =
  'w-full border-0 border-b border-[#cbd2ca] bg-transparent py-3.5 text-[13px] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-brand';
const labelClass =
  'mb-2 block text-[11px] font-extrabold uppercase tracking-[0.08em] text-ink';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactPage() {
  const { siteContent, systemSettings } = useAppSelector((s) => s.content.content);
  const intro = siteContent?.contact?.section1;
  const blurb = siteContent?.contact?.intro;
  const faq = siteContent?.contact?.faq;
  const contact = systemSettings?.contact;
  const services = getServiceEntries(siteContent);

  const phone = contact?.phones?.[0] ?? '';
  const address = contact?.addresses?.[0];

  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const set = (key: keyof typeof form) => (value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    setError('');

    try {
      await SubscriberService.createSubscribe({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        type: 'enquiry',
        createdAt: new Date().toISOString(),
        metadata: {
          message: [form.service, form.message].filter(Boolean).join(' — '),
        },
      });
      setStatus('sent');
      setForm({ name: '', email: '', phone: '', service: '', message: '' });
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Could not send your message.');
    }
  }

  return (
    <main>
      <PageHero
        overline={intro?.overline}
        title={intro?.title || 'Let’s plan your smart space.'}
        description={intro?.body}
        actions={
          <>
            {phone ? (
              <ActionLink href={`tel:${phone.replace(/\s+/g, '')}`} className={buttonStyles.primary}>
                Call {phone}
              </ActionLink>
            ) : null}
            {contact?.email ? (
              <ActionLink href={`mailto:${contact.email}`} className={buttonStyles.ghost}>
                Send an email
              </ActionLink>
            ) : null}
          </>
        }
      />

      <section className='py-16 md:py-[110px]'>
        <div className={cn(shell, 'grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[90px]')}>
          <div>
            {blurb ? (
              <div className='mb-8'>
                {blurb.overline ? <span className={eyebrow}>{blurb.overline}</span> : null}
                <h2 className={heading}>{blurb.title}</h2>
                {blurb.body ? (
                  <p className='mt-4 text-[15px] leading-[1.8] text-muted-foreground'>
                    {blurb.body}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div className='border-t border-hairline'>
              {phone ? (
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className='flex gap-4 border-b border-hairline py-5'
                >
                  <i className='grid h-[43px] w-[43px] shrink-0 place-items-center rounded-full bg-surface text-brand-dark'>
                    <Phone className='h-4 w-4' />
                  </i>
                  <span className='flex flex-col gap-1'>
                    <small className='text-[10px] uppercase tracking-[0.12em] text-muted-foreground'>
                      Phone
                    </small>
                    <b className='text-[13px] font-semibold leading-[1.6] text-ink'>{phone}</b>
                  </span>
                </a>
              ) : null}

              {contact?.email ? (
                <a
                  href={`mailto:${contact.email}`}
                  className='flex gap-4 border-b border-hairline py-5'
                >
                  <i className='grid h-[43px] w-[43px] shrink-0 place-items-center rounded-full bg-surface text-brand-dark'>
                    <Mail className='h-4 w-4' />
                  </i>
                  <span className='flex flex-col gap-1'>
                    <small className='text-[10px] uppercase tracking-[0.12em] text-muted-foreground'>
                      Email
                    </small>
                    <b className='text-[13px] font-semibold leading-[1.6] text-ink'>
                      {contact.email}
                    </b>
                  </span>
                </a>
              ) : null}

              {address?.address ? (
                <div className='flex gap-4 border-b border-hairline py-5'>
                  <i className='grid h-[43px] w-[43px] shrink-0 place-items-center rounded-full bg-surface text-brand-dark'>
                    <MapPin className='h-4 w-4' />
                  </i>
                  <span className='flex flex-col gap-1'>
                    <small className='text-[10px] uppercase tracking-[0.12em] text-muted-foreground'>
                      Office
                    </small>
                    <b className='text-[13px] font-semibold leading-[1.6] text-ink'>
                      {address.address}
                    </b>
                  </span>
                </div>
              ) : null}

              <div className='flex gap-4 border-b border-hairline py-5'>
                <i className='grid h-[43px] w-[43px] shrink-0 place-items-center rounded-full bg-surface text-brand-dark'>
                  <Clock className='h-4 w-4' />
                </i>
                <span className='flex flex-col gap-1'>
                  <small className='text-[10px] uppercase tracking-[0.12em] text-muted-foreground'>
                    Hours
                  </small>
                  <b className='text-[13px] font-semibold leading-[1.6] text-ink'>
                    Monday – Saturday, 8:00 – 18:00
                  </b>
                </span>
              </div>
            </div>
          </div>

          <div className='rounded-3xl bg-surface p-6 sm:p-9'>
            {status === 'sent' ? (
              <div className='flex min-h-[420px] flex-col items-start justify-center gap-4'>
                <span className='grid h-14 w-14 place-items-center rounded-full bg-brand text-white'>
                  <Check className='h-6 w-6' />
                </span>
                <h3 className='font-heading text-[26px] font-semibold text-ink'>
                  Message received.
                </h3>
                <p className='max-w-[380px] text-[14px] leading-[1.8] text-muted-foreground'>
                  Thank you — we will get back to you shortly, usually within one working day.
                </p>
                <button
                  type='button'
                  className='mt-2 text-[12px] font-extrabold uppercase tracking-[0.08em] text-brand-dark'
                  onClick={() => setStatus('idle')}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className='space-y-5'>
                <div className='grid gap-5 sm:grid-cols-2'>
                  <label>
                    <span className={labelClass}>Name</span>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => set('name')(e.target.value)}
                      className={inputClass}
                      placeholder='Your full name'
                    />
                  </label>
                  <label>
                    <span className={labelClass}>Email</span>
                    <input
                      required
                      type='email'
                      value={form.email}
                      onChange={(e) => set('email')(e.target.value)}
                      className={inputClass}
                      placeholder='you@example.com'
                    />
                  </label>
                </div>

                <div className='grid gap-5 sm:grid-cols-2'>
                  <label>
                    <span className={labelClass}>Phone</span>
                    <input
                      value={form.phone}
                      onChange={(e) => set('phone')(e.target.value)}
                      className={inputClass}
                      placeholder='+234'
                    />
                  </label>
                  <label>
                    <span className={labelClass}>Service of interest</span>
                    <select
                      value={form.service}
                      onChange={(e) => set('service')(e.target.value)}
                      className={cn(inputClass, 'rounded-none')}
                    >
                      <option value=''>Select a service</option>
                      {services.map((service) => (
                        <option key={service.slug} value={service.section.title}>
                          {service.section.title}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label>
                  <span className={labelClass}>Project details</span>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => set('message')(e.target.value)}
                    className={cn(inputClass, 'resize-y')}
                    placeholder='Location, what you want to achieve, and any timeline'
                  />
                </label>

                {status === 'error' ? (
                  <p className='text-[12px] font-semibold text-brand-dark'>{error}</p>
                ) : null}

                <button
                  type='submit'
                  disabled={status === 'sending'}
                  className={cn(buttonStyles.dark, 'w-full disabled:opacity-60')}
                >
                  {status === 'sending' ? 'Sending…' : 'Send enquiry'}
                  {status !== 'sending' ? <ArrowRight className='h-[18px] w-[18px]' /> : null}
                </button>
                <p className='text-[10px] leading-[1.6] text-muted-foreground'>
                  We use your details only to respond to this enquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {address?.address ? (
        <section className='px-3 pb-16 md:px-4 md:pb-24'>
          <Reveal className={cn(shell, 'overflow-hidden rounded-[32px] bg-[linear-gradient(120deg,#171918,#283226)] px-8 py-14 text-white md:px-14 md:py-20')}>
            <div className='grid gap-8 md:grid-cols-[1fr_auto] md:items-end'>
              <div>
                <span className='text-[10px] uppercase tracking-[0.18em] text-brand'>
                  Visit the studio
                </span>
                <h2 className='mb-3 mt-4 font-heading text-[clamp(30px,4vw,48px)] font-semibold tracking-[-0.04em]'>
                  Find us in Abuja.
                </h2>
                <p className='max-w-[560px] text-[14px] leading-[1.8] text-white/60'>
                  {address.address}
                </p>
              </div>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(address.address)}`}
                target='_blank'
                rel='noreferrer'
                className={buttonStyles.light}
              >
                Get directions
                <ArrowRight className='h-[18px] w-[18px]' />
              </a>
            </div>
          </Reveal>
        </section>
      ) : null}

      {faq?.items?.length ? (
        <section className='py-16 md:py-[110px]'>
          <div className={cn(shell, 'grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24')}>
            <div>
              {faq.overline ? <span className={eyebrow}>{faq.overline}</span> : null}
              <h2 className={heading}>{faq.title}</h2>
              {faq.body ? (
                <p className='mt-4 text-[15px] leading-[1.8] text-muted-foreground'>{faq.body}</p>
              ) : null}
            </div>
            <div className='overflow-hidden rounded-2xl border border-hairline px-6'>
              {faq.items.map((item, index) => (
                <details
                  key={`${item.title}-${index}`}
                  className='group border-b border-hairline py-5 last:border-b-0'
                >
                  <summary className='flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-[17px] font-semibold text-ink'>
                    {item.title}
                    <span className='text-brand transition-transform group-open:rotate-45'>
                      +
                    </span>
                  </summary>
                  <p className='mt-3 text-[14px] leading-[1.8] text-muted-foreground'>
                    {item.body}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
