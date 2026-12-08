import { Camera, Home, Lock, Sparkles, Sun, Wifi } from 'lucide-react';
import { cn } from '@/lib/utils';

const ICONS = {
  'smart-home': Home,
  surveillance: Camera,
  'access-control': Lock,
  solar: Sun,
  networking: Wifi,
} as const;

function iconFor(slug: string, title?: string) {
  const key = slug.toLowerCase();
  if (key in ICONS) return ICONS[key as keyof typeof ICONS];

  const text = `${slug} ${title ?? ''}`.toLowerCase();
  if (text.includes('surveil') || text.includes('cctv') || text.includes('camera')) return Camera;
  if (text.includes('access') || text.includes('lock')) return Lock;
  if (text.includes('solar') || text.includes('inverter') || text.includes('power')) return Sun;
  if (text.includes('network') || text.includes('starlink') || text.includes('wifi')) return Wifi;
  if (text.includes('home') || text.includes('automation')) return Home;
  return Sparkles;
}

export function ServiceIcon({
  slug,
  title,
  className,
}: {
  slug: string;
  title?: string;
  className?: string;
}) {
  const Icon = iconFor(slug, title);
  return <Icon className={cn('h-7 w-7', className)} strokeWidth={1.7} aria-hidden />;
}

export default ServiceIcon;
