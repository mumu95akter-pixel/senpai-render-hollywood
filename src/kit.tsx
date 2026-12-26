// Motion primitives. Frame-driven only: interpolate(), clamped. Move, scale, fade, clip. Nothing else (M1).
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { C, E, H, ink, M, T, W, label } from './theme';
export type Side = 'left' | 'right' | 'center';
export type Word = { t: string; f: number };
export const pr = (f: number, a: number, b: number, e: (n: number) => number = E.in) =>
  interpolate(f, [a, Math.max(a + 0.001, b)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e });
export const mix = (k: number, a: number, b: number) => a + (b - a) * k;
/** 1 while on screen; leaves over T.out frames ending at d */
export const leave = (f: number, d: number) => 1 - pr(f, d - T.out, d - 1, E.out);
export const useF = () => useCurrentFrame();

/** words rise from behind a clean mask */
export const Rise: React.FC<{ children: React.ReactNode; at?: number; dur?: number; style?: React.CSSProperties }> = ({ children, at = 0, dur = T.in, style }) => {
  const k = pr(useF(), at, at + dur);
  return (
    <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.1em', marginBottom: '-0.1em', ...style }}>
      <span style={{ display: 'block', transform: `translateY(${(1 - k) * 112}%)` }}>{children}</span>
    </span>
  );
};
/** a side gradient, only as strong as the text needs */
export const Scrim: React.FC<{ side: Side | 'bottom' | 'full'; o: number }> = ({ side, o }) => {
  const g = side === 'left' ? `linear-gradient(90deg, ${ink(0.86)} 0%, ${ink(0.6)} 32%, ${ink(0)} 62%)`
    : side === 'right' ? `linear-gradient(270deg, ${ink(0.86)} 0%, ${ink(0.6)} 32%, ${ink(0)} 62%)`
      : side === 'bottom' ? `linear-gradient(0deg, ${ink(0.86)} 0%, ${ink(0)} 48%)` : ink(0.66);
  return <AbsoluteFill style={{ background: g, opacity: o }} />;
};
/** text column on the 96 px margin; `y` = where its middle sits (0..1) */
export const Col: React.FC<{ side: Side; w?: number; y?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ side, w = 760, y = 0.5, children, style }) => (
  <div style={{ position: 'absolute', top: H * y, transform: 'translateY(-50%)', width: w, textAlign: side === 'center' ? 'center' : 'left',
    left: side === 'left' ? M : side === 'center' ? (W - w) / 2 : W - M - w, ...style }}>{children}</div>
);
export const Rule: React.FC<{ w: number; k: number; c?: string; h?: number; style?: React.CSSProperties }> = ({ w, k, c = C.gold, h = 3, style }) => (
  <div style={{ width: w, height: h, background: c, transformOrigin: 'left center', transform: `scaleX(${k})`, ...style }} />
);
export const Small: React.FC<{ children: React.ReactNode; at?: number; c?: string; size?: number; style?: React.CSSProperties }> = ({ children, at = 0, c = C.cream, size = 32, style }) => {
  const k = pr(useF(), at, at + T.in);
  return <div style={{ ...label(size, c), opacity: k, transform: `translateY(${(1 - k) * 10}px)`, ...style }}>{children}</div>;
};
/** words that appear when they are spoken */
export const Spoken: React.FC<{ words: Word[]; style: React.CSSProperties }> = ({ words, style }) => {
  const f = useF();
  return (
    <div style={style}>
      {words.map((w, i) => { const k = pr(f, w.f - 2, w.f + 9); return <span key={i} style={{ display: 'inline-block', whiteSpace: 'pre', opacity: k, transform: `translateY(${(1 - k) * 14}px)` }}>{w.t + (i < words.length - 1 ? ' ' : '')}</span>; })}
    </div>
  );
};
/** the pencil: a hand-drawn stroke that is pulled across */
export const Strike: React.FC<{ w: number; at: number; dur?: number; c?: string; h?: number; t?: number; style?: React.CSSProperties }> = ({ w, at, dur = 9, c = C.red, h = 30, t = 7, style }) => {
  const k = pr(useF(), at, at + dur, E.cam);
  return (
    <svg width={w} height={h} style={{ position: 'absolute', overflow: 'visible', clipPath: `inset(-20px ${(1 - k) * 100}% -20px -10px)`, ...style }}>
      <path d={`M -6 ${h * 0.62} C ${w * 0.22} ${h * 0.36}, ${w * 0.48} ${h * 0.7}, ${w * 0.7} ${h * 0.42} S ${w * 0.95} ${h * 0.5}, ${w + 8} ${h * 0.34}`} fill="none" stroke={c} strokeWidth={t} strokeLinecap="round" />
    </svg>
  );
};
