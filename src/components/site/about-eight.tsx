'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

const TILES = [
  {
    src: '/images/services/smart-home.png',
    label: 'Smart home',
    position: 'left-[2%] top-[1%]',
  },
  {
    src: '/images/services/surveillance.png',
    label: 'Surveillance',
    position: 'left-[53%] top-[1%]',
  },
  {
    src: '/images/services/solar.png',
    label: 'Solar power',
    position: 'left-[2%] top-[54%]',
  },
  {
    src: '/images/services/networking.png',
    label: 'Networking',
    position: 'left-[53%] top-[54%]',
  },
];

export default function AboutEight() {
  const reduceMotion = useReducedMotion();

  return (
    <div className='relative mx-auto aspect-square w-full max-w-[560px]'>
      <motion.span
        aria-hidden
        className='pointer-events-none absolute inset-0 grid select-none place-items-center font-heading text-[clamp(230px,30vw,440px)] font-semibold leading-none text-brand/10'
        animate={reduceMotion ? undefined : { scale: [1, 1.04, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        8
      </motion.span>

      <motion.span
        aria-hidden
        className='pointer-events-none absolute inset-[5%] rounded-full border border-dashed border-brand/25'
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      />

      {TILES.map((tile, index) => (
        <motion.div
          key={tile.src}
          className={`group absolute h-[45%] w-[45%] overflow-hidden rounded-full border-[6px] border-white shadow-[0_24px_50px_-28px_rgba(7,11,10,0.55)] ${tile.position}`}
          animate={reduceMotion ? undefined : { y: [0, -12, 0] }}
          transition={{
            duration: 6 + index,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.5,
          }}
        >
          <Image
            src={tile.src}
            alt={tile.label}
            fill
            sizes='(min-width: 1024px) 260px, 45vw'
            className='object-cover transition-transform duration-500 group-hover:scale-110'
          />
          <div className='absolute inset-0 flex items-center justify-center bg-ink/65 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100'>
            <span className='px-4 text-center font-heading text-[12px] font-semibold uppercase tracking-[0.14em] text-white'>
              {tile.label}
            </span>
          </div>
        </motion.div>
      ))}

      <span
        aria-hidden
        className='absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-brand'
      />
    </div>
  );
}
