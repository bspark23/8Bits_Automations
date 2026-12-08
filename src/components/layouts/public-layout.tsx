'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppSelector } from '@/store/hooks';
import SocialIcon from '@/components/ui/social-icon';
import type { ContactInfo } from '@/models/settings';

const contactableKeys = ['get in touch', 'contact us', 'our contact', 'contact'];

function getPhones(data?: Partial<ContactInfo> | null) {
  return Array.isArray(data?.phones)
    ? data.phones.filter((p) => typeof p === 'string' && p.trim())
    : [];
}

function getAddress(data?: Partial<ContactInfo> | null) {
  return Array.isArray(data?.addresses) && data.addresses[0]?.address
    ? data.addresses[0].address
    : '';
}

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { systemSettings } = useAppSelector((state) => state.content.content);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const {
    headerLinks = [],
    footerLinks = [],
    socialLinks = [],
  } = systemSettings;
  const contact: Partial<ContactInfo> = systemSettings?.contact ?? {};
  const phones = getPhones(contact);
  const address = getAddress(contact);

  const navLinks = useMemo(
    () => headerLinks.filter((link) => !link.isButton),
    [headerLinks],
  );

  const actionLinks = useMemo(
    () => headerLinks.filter((link) => link.isButton),
    [headerLinks],
  );

  const isActiveLink = useMemo(() => {
    const current = (pathname ?? '/').replace(/\/+$/, '') || '/';
    return (href: string) => {
      if (!href.startsWith('/')) return false;
      const target = href.replace(/\/+$/, '') || '/';
      if (target === '/') return current === '/';
      return current === target || current.startsWith(`${target}/`);
    };
  }, [pathname]);

  const navItemClass = (active: boolean) =>
    cn(
      'relative py-1 text-[13px] font-bold tracking-[0.01em] text-ink transition-colors',
      'after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:bg-brand after:transition-all after:duration-200',
      active ? 'after:w-full' : 'after:w-0 hover:after:w-full',
    );

  return (
    <>
      <header className='sticky top-0 z-50 px-3 pt-3 md:px-4 md:pt-4'>
        <div className='mx-auto overflow-hidden rounded-2xl border border-black/[0.06] bg-white/92 backdrop-blur-xl'>
          <div className='flex h-[66px] items-center justify-between gap-6 px-4 md:h-[76px] md:px-6'>
            <Link
              href='/'
              className='flex min-w-max items-center'
              aria-label='8Bits Automations home'
            >
              <Image
                src='/images/8Bits_Automations_Logo_Restored.svg'
                alt={systemSettings?.siteName || '8Bits Automations'}
                width={1070}
                height={649}
                priority
                className='h-11 w-auto md:h-[52px]'
              />
            </Link>

            <nav className='hidden items-center gap-7 lg:flex' aria-label='Main navigation'>
              {navLinks.map((link) =>
                Array.isArray(link.dropdown) && link.dropdown.length > 0 ? (
                  <div key={link.label} className='group relative'>
                    <div className='flex items-center gap-1'>
                      <Link href={link.href} className={navItemClass(isActiveLink(link.href))}>
                        {link.label}
                      </Link>
                      <ChevronDown className='h-3.5 w-3.5 text-ink/50 transition-transform group-hover:rotate-180' />
                    </div>
                    <div className='invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-5 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100'>
                      <div className='overflow-hidden rounded-2xl border border-hairline bg-white'>
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className='block border-b border-hairline px-5 py-3 text-[12px] font-semibold text-ink/75 transition-colors last:border-b-0 hover:bg-surface hover:text-brand-dark'
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={navItemClass(isActiveLink(link.href))}
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </nav>

            <div className='flex items-center gap-2'>
              {actionLinks.slice(0, 1).map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className='hidden items-center gap-2.5 rounded-full bg-ink px-5 py-3 text-[13px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-black lg:inline-flex'
                  target={link.target}
                  rel={link.target === '_blank' ? 'noreferrer' : undefined}
                >
                  {link.label}
                  <ArrowRight className='h-4 w-4' />
                </a>
              ))}

              <button
                className='rounded-full p-2 text-ink transition-colors hover:bg-black/5 lg:hidden'
                onClick={() => setIsMobileMenuOpen((open) => !open)}
                aria-label='Toggle menu'
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className='h-6 w-6' /> : <Menu className='h-6 w-6' />}
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className='border-t border-hairline bg-white px-4 pb-6 pt-2 lg:hidden'>
              <nav className='flex flex-col' aria-label='Mobile navigation'>
                {navLinks.map((link) => (
                  <div key={link.label} className='border-b border-hairline py-1'>
                    <Link
                      href={link.href}
                      className={cn(
                        'block py-3 text-sm font-bold text-ink',
                        isActiveLink(link.href) && 'text-brand-dark',
                      )}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                    {Array.isArray(link.dropdown) && link.dropdown.length > 0 ? (
                      <div className='grid gap-1 pb-3 pl-3'>
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className='py-1.5 text-[13px] text-ink/65 hover:text-ink'
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
                {actionLinks.slice(0, 1).map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className='mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-4 text-[13px] font-bold text-white'
                    target={link.target}
                    rel={link.target === '_blank' ? 'noreferrer' : undefined}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                    <ArrowRight className='h-4 w-4' />
                  </a>
                ))}
              </nav>
            </div>
          )}
        </div>
      </header>

      {children}

      <footer className='bg-ink-deep text-white/60'>
        <div className='mx-auto w-[min(1180px,calc(100%-48px))]'>
          <div className='grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr]'>
            <div>
              <Link
                href='/'
                aria-label='8Bits Automations home'
                className='inline-flex rounded-xl bg-white px-3 py-2'
              >
                <Image
                  src='/images/8Bits_Automations_Logo_Restored.svg'
                  alt={systemSettings?.siteName || '8Bits Automations'}
                  width={1070}
                  height={649}
                  className='h-11 w-auto md:h-12'
                />
              </Link>
              <p className='mt-6 max-w-[340px] text-xs leading-7'>
                {systemSettings?.siteDescription ||
                  'Secure. Convenient. Connected. We engineer intelligent spaces that work around the people living and working in them.'}
              </p>
              <p className='mt-4 text-xs leading-7 text-white/45'>
                {systemSettings?.siteSlogan}
              </p>
              <div className='mt-6 flex gap-2.5'>
                {socialLinks.map((link, i) => (
                  <a
                    key={`${link.href}-${i}`}
                    href={link.href}
                    className='flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-brand hover:bg-brand hover:text-white'
                    aria-label={link.label}
                    target={link.target}
                    rel={link.target === '_blank' ? 'noreferrer' : undefined}
                  >
                    <SocialIcon label={link.label} />
                  </a>
                ))}
              </div>
            </div>

            {footerLinks.map((section) =>
              contactableKeys.includes(section.section.toLowerCase()) ? (
                <div key={section.section}>
                  <h4 className='mb-5 font-heading text-sm font-semibold text-white'>
                    {section.section}
                  </h4>
                  <ul className='space-y-4 text-xs leading-6'>
                    {phones.map((phone, i) => (
                      <li key={`phone-${i}`} className='flex items-start gap-3'>
                        <Phone className='mt-1 h-3.5 w-3.5 shrink-0 text-brand' />
                        <a href={`tel:${phone.replace(/\s+/g, '')}`} className='hover:text-brand'>
                          {phone}
                        </a>
                      </li>
                    ))}
                    {contact?.email ? (
                      <li className='flex items-start gap-3'>
                        <Mail className='mt-1 h-3.5 w-3.5 shrink-0 text-brand' />
                        <a href={`mailto:${contact.email}`} className='hover:text-brand'>
                          {contact.email}
                        </a>
                      </li>
                    ) : null}
                    {address ? (
                      <li className='flex items-start gap-3'>
                        <MapPin className='mt-1 h-3.5 w-3.5 shrink-0 text-brand' />
                        <span>{address}</span>
                      </li>
                    ) : null}
                  </ul>
                </div>
              ) : (
                <div key={section.section}>
                  <h4 className='mb-5 font-heading text-sm font-semibold text-white'>
                    {section.section}
                  </h4>
                  <ul className='space-y-2.5 text-xs'>
                    {section.links.map((link) => (
                      <li key={`${link.label}-${link.href}`}>
                        <Link href={link.href} className='transition-colors hover:text-brand'>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ),
            )}
          </div>

          <div className='flex flex-col justify-between gap-3 border-t border-white/10 py-6 text-[10px] uppercase tracking-[0.08em] md:flex-row'>
            <span>
              © {new Date().getFullYear()} {systemSettings?.siteName || '8Bits Automations'}. All
              rights reserved.
            </span>
            <span>Abuja based. Nationwide delivery.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
