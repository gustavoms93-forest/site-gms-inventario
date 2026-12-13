import React from 'react';

interface ParticleSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  isStar: boolean;
}

const SNOWFLAKES: ParticleSpec[] = [
  { id: 1, left: '3%', size: 12, duration: '12s', delay: '-2s', opacity: 0.55, isStar: true },
  { id: 2, left: '8%', size: 6, duration: '15s', delay: '-8s', opacity: 0.45, isStar: false },
  { id: 3, left: '14%', size: 10, duration: '11s', delay: '-5s', opacity: 0.5, isStar: true },
  { id: 4, left: '19%', size: 5, duration: '16s', delay: '-11s', opacity: 0.4, isStar: false },
  { id: 5, left: '25%', size: 8, duration: '13s', delay: '-3s', opacity: 0.5, isStar: false },
  { id: 6, left: '31%', size: 13, duration: '14s', delay: '-9s', opacity: 0.6, isStar: true },
  { id: 7, left: '37%', size: 6, duration: '17s', delay: '-4s', opacity: 0.4, isStar: false },
  { id: 8, left: '43%', size: 11, duration: '10s', delay: '-6s', opacity: 0.55, isStar: true },
  { id: 9, left: '49%', size: 7, duration: '15s', delay: '-1s', opacity: 0.45, isStar: false },
  { id: 10, left: '54%', size: 12, duration: '12.5s', delay: '-7s', opacity: 0.5, isStar: true },
  { id: 11, left: '60%', size: 5, duration: '16.5s', delay: '-12s', opacity: 0.4, isStar: false },
  { id: 12, left: '66%', size: 10, duration: '11.5s', delay: '-3.5s', opacity: 0.55, isStar: true },
  { id: 13, left: '72%', size: 6, duration: '14.5s', delay: '-10s', opacity: 0.45, isStar: false },
  { id: 14, left: '78%', size: 13, duration: '13.5s', delay: '-5.5s', opacity: 0.55, isStar: true },
  { id: 15, left: '84%', size: 7, duration: '15.5s', delay: '-2.5s', opacity: 0.4, isStar: false },
  { id: 16, left: '90%', size: 11, duration: '12s', delay: '-8.5s', opacity: 0.5, isStar: true },
  { id: 17, left: '95%', size: 6, duration: '16s', delay: '-4.5s', opacity: 0.45, isStar: false },
  { id: 18, left: '22%', size: 9, duration: '14s', delay: '-13s', opacity: 0.4, isStar: false },
  { id: 19, left: '46%', size: 8, duration: '13s', delay: '-9.5s', opacity: 0.45, isStar: false },
  { id: 20, left: '69%', size: 9, duration: '12s', delay: '-1.5s', opacity: 0.5, isStar: false },
];

const SPARKLES: ParticleSpec[] = [
  { id: 1, left: '5%', size: 14, duration: '9s', delay: '-1s', opacity: 0.65, isStar: true },
  { id: 2, left: '12%', size: 6, duration: '12s', delay: '-6s', opacity: 0.5, isStar: false },
  { id: 3, left: '18%', size: 11, duration: '10.5s', delay: '-3s', opacity: 0.6, isStar: true },
  { id: 4, left: '26%', size: 5, duration: '13s', delay: '-8s', opacity: 0.45, isStar: false },
  { id: 5, left: '34%', size: 13, duration: '11s', delay: '-4.5s', opacity: 0.65, isStar: true },
  { id: 6, left: '41%', size: 7, duration: '14s', delay: '-9s', opacity: 0.45, isStar: false },
  { id: 7, left: '49%', size: 12, duration: '9.5s', delay: '-2s', opacity: 0.6, isStar: true },
  { id: 8, left: '58%', size: 6, duration: '12.5s', delay: '-7s', opacity: 0.5, isStar: false },
  { id: 9, left: '65%', size: 14, duration: '10s', delay: '-5s', opacity: 0.65, isStar: true },
  { id: 10, left: '73%', size: 5, duration: '13.5s', delay: '-10s', opacity: 0.45, isStar: false },
  { id: 11, left: '81%', size: 12, duration: '11.5s', delay: '-3.5s', opacity: 0.6, isStar: true },
  { id: 12, left: '88%', size: 6, duration: '14.5s', delay: '-8.5s', opacity: 0.5, isStar: false },
  { id: 13, left: '94%', size: 11, duration: '10.5s', delay: '-1.5s', opacity: 0.6, isStar: true },
];

export function SnowfallOverlay({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const flakeColor = variant === 'dark' ? '#e0f2fe' : '#93c5fd';
  const dotColor = variant === 'dark' ? 'rgba(255, 255, 255, 0.85)' : 'rgba(147, 197, 253, 0.75)';

  return (
    <div
      className="fixed inset-0 pointer-events-none z-40 overflow-hidden select-none"
      aria-hidden="true"
    >
      {SNOWFLAKES.map((flake) => (
        <div
          key={flake.id}
          className="christmas-snowflake absolute -top-6"
          style={{
            left: flake.left,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        >
          {flake.isStar ? (
            <svg
              width={flake.size}
              height={flake.size}
              viewBox="0 0 24 24"
              fill="none"
              stroke={flakeColor}
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="12" y1="2" x2="12" y2="22" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
              <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
            </svg>
          ) : (
            <div
              className="rounded-full"
              style={{
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                backgroundColor: dotColor,
                boxShadow: variant === 'dark' ? '0 0 6px rgba(224,242,254,0.6)' : '0 0 4px rgba(59,130,246,0.2)',
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export function NewYearSparklesOverlay({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const starColor = variant === 'dark' ? '#fde047' : '#d97706';
  const dotColor = variant === 'dark' ? 'rgba(253, 224, 71, 0.85)' : 'rgba(217, 119, 6, 0.55)';

  return (
    <div
      className="fixed inset-0 pointer-events-none z-40 overflow-hidden select-none"
      aria-hidden="true"
    >
      {SPARKLES.map((item) => (
        <div
          key={item.id}
          className="newyear-sparkle-fall absolute -top-6"
          style={{
            left: item.left,
            opacity: item.opacity,
            animationDuration: item.duration,
            animationDelay: item.delay,
          }}
        >
          {item.isStar ? (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill={starColor}>
              <path d="M12 2L14.1 9.9L22 12L14.1 14.1L12 22L9.9 14.1L2 12L9.9 9.9L12 2Z" />
            </svg>
          ) : (
            <div
              className="rounded-full"
              style={{
                width: `${item.size}px`,
                height: `${item.size}px`,
                backgroundColor: dotColor,
                boxShadow: '0 0 6px rgba(251, 191, 36, 0.55)',
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

const CHRISTMAS_LIGHT_COLORS = [
  '#ef4444', // Crimson
  '#fbbf24', // Warm Gold
  '#34d399', // Pine Emerald
  '#f8fafc', // Frost White
];

const NEWYEAR_LIGHT_COLORS = [
  '#fbbf24', // Champagne Gold
  '#fef08a', // Soft Gold
  '#f8fafc', // Celebration White
  '#f59e0b', // Amber Gold
];

export function ChristmasLightsGarland() {
  const bulbs = Array.from({ length: 24 }, (_, idx) => ({
    id: idx,
    color: CHRISTMAS_LIGHT_COLORS[idx % CHRISTMAS_LIGHT_COLORS.length],
    delay: `${(idx % 4) * 0.45}s`,
  }));

  return (
    <div
      className="absolute left-0 right-0 -bottom-3 h-3.5 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      <div className="max-w-7xl mx-auto px-2 flex items-start justify-between">
        {bulbs.map((bulb) => (
          <div key={bulb.id} className="flex flex-col items-center">
            <span className="w-[2px] h-1 bg-emerald-950/90 block" />
            <span
              className="christmas-twinkle w-2 h-2.5 rounded-full block"
              style={{
                backgroundColor: bulb.color,
                boxShadow: `0 0 8px ${bulb.color}`,
                animationDelay: bulb.delay,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function NewYearLightsGarland() {
  const bulbs = Array.from({ length: 24 }, (_, idx) => ({
    id: idx,
    color: NEWYEAR_LIGHT_COLORS[idx % NEWYEAR_LIGHT_COLORS.length],
    delay: `${(idx % 4) * 0.4}s`,
  }));

  return (
    <div
      className="absolute left-0 right-0 -bottom-3 h-3.5 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      <div className="max-w-7xl mx-auto px-2 flex items-start justify-between">
        {bulbs.map((bulb) => (
          <div key={bulb.id} className="flex flex-col items-center">
            <span className="w-[2px] h-1 bg-slate-900/90 block" />
            <span
              className="christmas-twinkle w-2 h-2.5 rounded-full block"
              style={{
                backgroundColor: bulb.color,
                boxShadow: `0 0 8px ${bulb.color}`,
                animationDelay: bulb.delay,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ChristmasPineBadgeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2L14.2 6.5L19 7L15.4 10.2L16.5 15L12 12.6L7.5 15L8.6 10.2L5 7L9.8 6.5L12 2Z"
        fill="#fbbf24"
      />
      <path d="M12 8.5L18.5 18H5.5L12 8.5Z" fill="#15803d" />
      <rect x="10.8" y="18" width="2.4" height="3.5" rx="0.6" fill="#92400e" />
      <circle cx="10.5" cy="14" r="1" fill="#ef4444" />
      <circle cx="14" cy="16" r="1" fill="#fbbf24" />
    </svg>
  );
}

export function NewYearStarBadgeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2L14.2 8.8L21 11L14.2 13.2L12 20L9.8 13.2L3 11L9.8 8.8L12 2Z"
        fill="#f59e0b"
      />
      <path
        d="M19 3L19.8 5.2L22 6L19.8 6.8L19 9L18.2 6.8L16 6L18.2 5.2L19 3Z"
        fill="#fbbf24"
      />
      <circle cx="5.5" cy="18" r="1.3" fill="#fbbf24" />
    </svg>
  );
}

export function SantaHatAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 30"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Corpo do gorro inclinado suavemente acompanhando a folha */}
      <path
        d="M5 20C6.5 9.5 14.5 3.5 24 4.2C28 4.5 30.8 7.6 29.8 11.4C28.4 10.6 26.2 10.6 24.4 12.2C22.6 13.8 22.2 16.8 22.2 20H5Z"
        fill="#dc2626"
      />
      <path
        d="M8.5 18.5C9.5 11.5 15 6.8 21.8 6.5"
        stroke="#ef4444"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Barra branca ajustada */}
      <rect x="3" y="18.5" width="21" height="5.5" rx="2.75" fill="#ffffff" />
      {/* Pompom */}
      <circle cx="30" cy="12" r="3.2" fill="#ffffff" />
    </svg>
  );
}

export function NewYearHatAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 28"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Chapéu festivo dourado de Ano Novo */}
      <path d="M7 21L16 4L25 21H7Z" fill="#f59e0b" />
      <path d="M10.5 14.5L21.5 14.5" stroke="#fef08a" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="5" y="20" width="22" height="4" rx="2" fill="#fef08a" />
      <circle cx="16" cy="3.5" r="2.5" fill="#ffffff" />
    </svg>
  );
}
