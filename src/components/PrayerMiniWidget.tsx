import React, { useEffect, useState } from 'react';
import { readPrayerWidgetSnapshot } from '../utils/nativePrayerAlarm';

export function PrayerMiniWidget() {
  const [now, setNow] = useState(() => new Date());
  const [size, setSize] = useState<'small' | 'medium' | 'large'>('medium');

  useEffect(() => {
    const update = () => setNow(new Date());
    const timer = window.setInterval(update, 1000);
    window.addEventListener('storage', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('storage', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  const s = readPrayerWidgetSnapshot(now);
  const tr = s.lang === 'tr';
  const day = (at: number) =>
    new Intl.DateTimeFormat('en-CA', {
      timeZone: s.zone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(at);
  const fmt = (at: number) =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: s.zone,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).format(at);

  const next = s.events.find((p) => p.at > now.getTime());
  const today = s.events.filter((p) => day(p.at) === day(now.getTime())).slice(0, 6);
  const totalSec = next ? Math.max(0, Math.floor((next.at - now.getTime()) / 1000)) : 0;
  const remaining = [
    Math.floor(totalSec / 3600),
    Math.floor((totalSec % 3600) / 60),
    totalSec % 60,
  ]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');

  return (
    <main
      style={{
        minHeight: '100dvh',
        background: '#070E18',
        color: '#F5F3EB',
        padding: 14,
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div
        style={{
          maxWidth: size === 'small' ? 240 : 440,
          margin: '0 auto',
          background: 'linear-gradient(135deg, #0B2220 0%, #0E1E30 52%, #091321 100%)',
          border: '1px solid rgba(235,202,122,0.38)',
          borderRadius: 24,
          padding: 16,
          boxShadow: '0 16px 36px rgba(0,0,0,0.45)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <img
            src={`${import.meta.env.BASE_URL}icon-192.png`}
            width="34"
            height="34"
            alt=""
            style={{ borderRadius: 9 }}
          />
          <div>
            <strong style={{ color: '#EBCA7A', fontSize: 13 }}>Nur-u Dua &amp; Ezan</strong>
            <div style={{ fontSize: 11, color: '#C2D6CE' }}>
              {s.city}
              {s.hijri ? ` · ${s.hijri}` : ''}
            </div>
          </div>
        </div>

        {next ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 10,
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: 12, color: '#C2D6CE' }}>
                {tr ? 'Sıradaki vakit' : 'Next prayer'} · {next.label}
              </div>
              <strong
                data-mini-next
                style={{ fontSize: 34, color: '#EBCA7A', fontVariantNumeric: 'tabular-nums' }}
              >
                {fmt(next.at)}
              </strong>
            </div>
            <div
              style={{
                background: 'rgba(235,202,122,0.18)',
                border: '1px solid rgba(235,202,122,0.4)',
                borderRadius: 12,
                padding: '6px 11px',
                textAlign: 'right',
              }}
            >
              <small style={{ color: '#C2D6CE', fontSize: 10, display: 'block' }}>
                {tr ? 'Vakte Kalan' : 'Remaining'}
              </small>
              <div
                data-mini-countdown
                style={{ fontWeight: 900, fontSize: 20, fontVariantNumeric: 'tabular-nums' }}
              >
                {remaining}
              </div>
            </div>
          </div>
        ) : (
          <p>{tr ? 'Vakit bulunamadı. Uygulamada konumu güncelleyin.' : 'No prayer time available.'}</p>
        )}

        {size !== 'small' && (
          <div
            data-mini-grid
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
              gap: 5,
              marginTop: 12,
            }}
          >
            {today.map((p) => {
              const isNext = next && p.at === next.at;
              return (
                <div
                  key={`${p.at}-${p.label}`}
                  style={{
                    borderRadius: 9,
                    padding: '6px 3px',
                    textAlign: 'center',
                    background: isNext ? '#EBCA7A' : 'rgba(255,255,255,0.07)',
                    color: isNext ? '#091321' : '#F5F3EB',
                  }}
                >
                  <div style={{ fontSize: 10, opacity: isNext ? 0.9 : 0.78 }}>{p.label}</div>
                  <b style={{ fontSize: 13, fontVariantNumeric: 'tabular-nums' }}>{fmt(p.at)}</b>
                </div>
              );
            })}
          </div>
        )}

        {size === 'large' && (
          <div
            style={{
              marginTop: 12,
              padding: 11,
              borderRadius: 14,
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(235,202,122,0.32)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 10.5,
                color: '#EBCA7A',
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              <span>{tr ? 'Gönül Ayeti / Hadisi' : 'Daily Verse / Hadith'}</span>
              <span style={{ color: '#C2D6CE' }}>{s.quote.source}</span>
            </div>
            {s.quote.arabic && (
              <div
                dir="rtl"
                style={{
                  textAlign: 'right',
                  fontSize: 15,
                  color: '#EBCA7A',
                  marginBottom: 4,
                  fontWeight: 600,
                }}
              >
                {s.quote.arabic}
              </div>
            )}
            <div style={{ fontSize: 12.5, lineHeight: 1.45 }}>“{s.quote.text}”</div>
          </div>
        )}

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 6,
            alignItems: 'center',
            marginTop: 14,
            fontSize: 12,
          }}
        >
          <div style={{ display: 'flex', gap: 5 }}>
            {(['small', 'medium', 'large'] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSize(sz)}
                style={{
                  border: '1px solid rgba(235,202,122,0.45)',
                  borderRadius: 8,
                  padding: '4px 8px',
                  cursor: 'pointer',
                  background: size === sz ? '#EBCA7A' : 'transparent',
                  color: size === sz ? '#091321' : '#EBCA7A',
                  fontWeight: 700,
                }}
              >
                {sz === 'small'
                  ? tr
                    ? 'Küçük'
                    : 'Small'
                  : sz === 'medium'
                  ? tr
                    ? 'Orta'
                    : 'Medium'
                  : tr
                  ? 'Büyük'
                  : 'Large'}
              </button>
            ))}
          </div>
          <a href="/" style={{ textDecoration: 'underline', color: '#EBCA7A', fontWeight: 700 }}>
            {tr ? 'Programı aç' : 'Open app'}
          </a>
        </div>
      </div>
    </main>
  );
}
