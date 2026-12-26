// One signature moment per scene (M6), plus the pay-off in scene_12.
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { C, E, F, H, M, T, W, ink, label, poster, quote } from './theme';
import { Col, Rise, Rule, Scrim, Small, Strike, leave, mix, pr, useF } from './kit';
import { CARD_H, CARD_W, CardFace } from './pieces';

/** 01: ten faces fill a wall, 4 frames apart */
export const PortraitWall: React.FC<{ d: number; faces: { src: string; pos: string }[]; numAt: number; still?: number }> = ({ d, faces, numAt }) => {
  const f = useF(), w = W / 5, h = H / 2, z = 1 + 0.03 * (f / d);
  return (
    <AbsoluteFill style={{ background: C.ink, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${z})` }}>
        {faces.map((a, i) => { const k = pr(f, i * 4, i * 4 + 9); return (
          <div key={i} style={{ position: 'absolute', left: (i % 5) * w, top: Math.floor(i / 5) * h, width: w, height: h, overflow: 'hidden', clipPath: `inset(${(1 - k) * 100}% 3px 3px 3px)` }}>
            <Img src={staticFile(a.src)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: a.pos, filter: 'saturate(0.72) sepia(0.12)' }} />
          </div>); })}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: ink(0.42), opacity: pr(f, numAt, numAt + 8) }} />
      <Col side="center" w={900}><Rise at={numAt} style={{ ...poster(620, C.gold), lineHeight: 1.02 }}>10</Rise></Col>
    </AbsoluteFill>
  );
};
/** 01: the whole question, in two lines */
export const Question: React.FC<{ d: number; lines: string[]; ats: number[] }> = ({ d, lines, ats }) => {
  const f = useF();
  return <AbsoluteFill style={{ opacity: leave(f, d) }}><Scrim side="full" o={0.55 * pr(f, 0, 20)} />
    <Col side="center" w={1500} y={0.52}>{lines.map((l, i) => { const k = pr(f, ats[i], ats[i] + 18); return <div key={i} style={{ ...quote(84), opacity: k, transform: `translateY(${(1 - k) * 16}px)` }}>{l}</div>; })}</Col></AbsoluteFill>;
};

/** 02: the cast list. The part stays, the name changes. */
export const CastList: React.FC<{ d: number; typeAt: number; outAt?: number; inAt?: number; phase: 1 | 2 }> = ({ d, typeAt, outAt = 9999, inAt = 9999, phase }) => {
  const f = useF(), z = 1 + 0.025 * (f / d);
  const typed = (s: string, at: number) => s.slice(0, Math.max(0, Math.floor((f - at) / 1.6)));
  const row = (y: number, a: string, b: string, o = 0.42) => <>
    <div style={{ position: 'absolute', left: 250, top: y, ...label(38, C.ink), opacity: o }}>{a}</div><div style={{ position: 'absolute', left: 860, top: y, ...label(38, C.ink), opacity: o }}>{b}</div>
    <div style={{ position: 'absolute', left: 250, top: y + 62, width: 1420, height: 2, background: 'rgba(13,12,15,0.2)' }} /></>;
  return (
    <AbsoluteFill style={{ background: C.ink, opacity: leave(f, d) }}>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: '50% 58%' }}>
        <Img src={staticFile('images/hw/sheet.png')} style={{ position: 'absolute', left: 130, top: -60, width: 1660, height: 1240 }} />
        <div style={{ position: 'absolute', left: 250, top: 96, ...poster(74, C.ink) }}>Cast list</div>
        <div style={{ position: 'absolute', right: 250, top: 122, ...label(34, C.ink) }}>1977</div>
        <div style={{ position: 'absolute', left: 250, top: 196, width: 1420, height: 5, background: C.ink }} />
        {row(236, 'Danny Zuko', 'John Travolta')}{row(326, 'Sandy Olsson', 'Olivia Newton-John')}{row(416, 'Betty Rizzo', 'Stockard Channing')}
        <div style={{ position: 'absolute', left: 250, top: 530, ...poster(80, C.ink) }}>Coach Calhoun</div>
        <div style={{ position: 'absolute', left: 860, top: 530, ...poster(80, C.ink), opacity: phase === 2 ? 1 - 0.45 * pr(f, outAt + 8, outAt + 18) : 1 }}>
          {phase === 1 ? typed('Harry Reems', typeAt) : 'Harry Reems'}
          {phase === 2 && <Strike w={455} at={outAt} style={{ left: 0, top: 40 }} t={10} />}
        </div>
        {phase === 2 && <div style={{ position: 'absolute', left: 860, top: 650, ...poster(80, C.red) }}>{typed('Sid Caesar', inAt)}</div>}
        <div style={{ position: 'absolute', left: 250, top: phase === 2 ? 770 : 660, width: 1420, height: 2, background: 'rgba(13,12,15,0.2)' }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** 03: a cream film frame closes around the picture */
export const FilmFrame: React.FC<{ d: number; label: string }> = ({ d, label: l }) => {
  const f = useF(), k = pr(f, 0, 18), o = leave(f, d), b = 74;
  const holes = Array.from({ length: 13 }, (_, i) => <div key={i} style={{ width: 62, height: 34, borderRadius: 7, background: C.ink }} />);
  const bar: React.CSSProperties = { position: 'absolute', left: 0, right: 0, height: b, background: C.cream, display: 'flex', justifyContent: 'space-around', alignItems: 'center' };
  return <AbsoluteFill style={{ opacity: o }}>
    <div style={{ ...bar, top: 0, transform: `translateY(${(k - 1) * b}px)` }}>{holes}</div><div style={{ ...bar, bottom: 0, transform: `translateY(${(1 - k) * b}px)` }}>{holes}</div>
    <div style={{ position: 'absolute', left: M, bottom: 120 }}><Rise at={10} style={poster(130)}>{l}</Rise></div></AbsoluteFill>;
};

/** 04: three marquee signs, one per show title */
export const Marquees: React.FC<{ d: number; names: string[]; ats: number[] }> = ({ d, names, ats }) => {
  const f = useF(), w = 536;
  return <AbsoluteFill style={{ opacity: leave(f, d) }}><Scrim side="bottom" o={1} />
    {names.map((n, i) => { const on = pr(f, ats[i], ats[i] + 3), x = M + i * (w + 60), bulbs = 13; return (
      <div key={i} style={{ position: 'absolute', left: x, bottom: M, width: w, height: 190, opacity: pr(f, 0, 12) }}>
        <div style={{ position: 'absolute', inset: 0, background: C.cream, opacity: 0.1 + 0.9 * on }} />
        <div style={{ position: 'absolute', inset: 16, background: C.ink }} />
        {[0, 1].map((r) => Array.from({ length: bulbs }, (_, b) => <div key={`${r}${b}`} style={{ position: 'absolute', left: 10 + b * ((w - 30) / (bulbs - 1)), top: r ? 177 : 3, width: 10, height: 10, borderRadius: 5, background: on ? ((b + Math.floor(f / 5)) % 3 ? C.red : C.ink) : C.ink }} />))}
        <div style={{ position: 'absolute', inset: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', ...poster(62, C.gold), opacity: 0.12 + 0.88 * on, whiteSpace: 'nowrap' }}>{n}</div>
      </div>); })}</AbsoluteFill>;
};
/** 05: six years as six ticks */
export const SixYears: React.FC<{ d: number }> = ({ d }) => {
  const f = useF();
  return <AbsoluteFill style={{ opacity: leave(f, d) }}><Scrim side="left" o={pr(f, 0, 12)} /><Col side="left" w={900}>
    <div style={{ display: 'flex', gap: 34, marginBottom: 34 }}>{Array.from({ length: 6 }, (_, i) => <svg key={i} width={74} height={150} style={{ overflow: 'visible' }}><path d={`M ${38 + (i % 2) * 5} 4 L ${32 - (i % 3) * 3} 146`} stroke={C.gold} strokeWidth={13} strokeLinecap="round" strokeDasharray={160} strokeDashoffset={160 * (1 - pr(f, 4 + i * 6, 11 + i * 6, E.cam))} /></svg>)}</div>
    <Rise at={8} style={poster(112)}>6 years</Rise><Rise at={13} style={poster(74)}>of acting classes</Rise></Col></AbsoluteFill>;
};
/** 06: seven lines, thin, one after another */
export const SevenLines: React.FC<{ d: number }> = ({ d }) => {
  const f = useF();
  return <AbsoluteFill style={{ opacity: leave(f, d) }}><Scrim side="full" o={pr(f, 0, 10)} />
    {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ position: 'absolute', left: M, top: 180 + i * 120, width: [1728, 1290, 1560, 980, 1640, 1180, 720][i], height: 3, background: i === 6 ? C.gold : 'rgba(243,235,221,0.75)', transformOrigin: 'left', transform: `scaleX(${pr(f, 2 + i * 5, 16 + i * 5)})` }} />)}
    <Col side="left" y={0.5} w={1000}><Rise at={12} style={{ ...poster(330, C.cream), lineHeight: 1 }}>7 lines</Rise></Col></AbsoluteFill>;
};
/** 06: every label turns into the name */
export const OnlyTheName: React.FC<{ d: number; flipAt: number }> = ({ d, flipAt }) => {
  const f = useF(), a = ['The boss', 'The sister', 'The detective', 'The villain', 'The neighbor', 'The lead'];
  return <AbsoluteFill style={{ opacity: leave(f, d) }}><Scrim side="full" o={0.85 * pr(f, 0, 12)} />
    {a.map((t, i) => { const at = flipAt + i * 3, k = pr(f, at, at + 9), x = i % 2 ? 1010 : M, y = 215 + Math.floor(i / 2) * 235; return (
      <div key={i} style={{ position: 'absolute', left: x, top: y, width: 820, height: 118, overflow: 'hidden' }}>
        <div style={{ ...poster(92), opacity: 0.8 * pr(f, i * 2, i * 2 + 12), transform: `translateY(${-k * 112}%)` }}>{t}</div>
        <div style={{ ...poster(92, C.gold), position: 'absolute', top: 0, transform: `translateY(${(1 - k) * 122}%)` }}>Jenna Jameson</div></div>); })}</AbsoluteFill>;
};
/** 08: four stars draw in */
export const FourStars: React.FC<{ d: number; at: number; by: string }> = ({ d, at, by }) => {
  const f = useF(), pts = Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 40 : 92, a = -Math.PI / 2 + (i * Math.PI) / 5; return `${100 + r * Math.cos(a)},${100 + r * Math.sin(a)}`; }).join(' ');
  return <AbsoluteFill style={{ opacity: leave(f, d) }}><Scrim side="full" o={0.8 * pr(f, 0, 12)} /><Col side="center" w={1200}>
    <div style={{ display: 'flex', justifyContent: 'center', gap: 30 }}>{[0, 1, 2, 3].map((i) => { const k = pr(f, at + i * 5, at + i * 5 + 12, E.cam); return <svg key={i} width={200} height={200}><polygon points={pts} fill={C.gold} fillOpacity={pr(f, at + i * 5 + 9, at + i * 5 + 15)} stroke={C.gold} strokeWidth={5} strokeDasharray={760} strokeDashoffset={760 * (1 - k)} /></svg>; })}</div>
    <Small at={4} size={40} style={{ marginTop: 26 }}>{by}</Small></Col></AbsoluteFill>;
};
/** 09: three lines, that grow into a script page */
export const ScriptPage: React.FC<{ d: number; full?: boolean }> = ({ d, full }) => {
  const f = useF(), n = full ? 17 : 3, wid = [560, 430, 610, 380, 520, 590, 300, 540, 460, 600, 350, 570, 490, 410, 620, 440, 530];
  return <AbsoluteFill style={{ opacity: leave(f, d) }}><Scrim side="left" o={pr(f, 0, 12)} />
    <div style={{ position: 'absolute', left: M, top: 96, width: 760 }}>{wid.slice(0, n).map((w, i) => { const at = full && i > 2 ? 4 + i * 2 : i * (full ? 0 : 8); const k = full && i < 3 ? 1 : pr(f, at, at + 12); return <div key={i} style={{ width: w, height: 9, marginLeft: i % 4 === 0 ? 120 : 0, marginBottom: 28, background: i < 3 ? C.gold : C.cream, opacity: i < 3 ? 1 : 0.7, transformOrigin: 'left', transform: `scaleX(${k})` }} />; })}</div>
    <Col side="left" y={full ? 0.86 : 0.46} w={760}>{full ? <Rise at={18} style={poster(96)}>More scenes</Rise> : <Rise at={6} style={poster(220)}>3 lines</Rise>}</Col></AbsoluteFill>;
};
/** 10: the search bar types the name */
export const SearchBar: React.FC<{ d: number; text: string; typeAt: number; sub: string }> = ({ d, text, typeAt, sub }) => {
  const f = useF(), n = Math.max(0, Math.floor((f - typeAt) / 2)), k = pr(f, 0, 15);
  return <AbsoluteFill style={{ opacity: leave(f, d) }}><Scrim side="full" o={0.72 * k} />
    <div style={{ position: 'absolute', left: 260, top: 452, width: 1400, height: 150, borderRadius: 75, border: `4px solid ${C.cream}`, background: ink(0.6), clipPath: `inset(-6px ${(1 - k) * 100}% -6px -6px)` }}>
      <svg width={70} height={70} style={{ position: 'absolute', left: 46, top: 36 }}><circle cx={28} cy={28} r={21} fill="none" stroke={C.gold} strokeWidth={6} /><path d="M44 44 L64 64" stroke={C.gold} strokeWidth={6} strokeLinecap="round" /></svg>
      <div style={{ position: 'absolute', left: 150, top: 29, ...label(72), fontWeight: 600, lineHeight: 1.15 }}>{text.slice(0, n)}<span style={{ opacity: n < text.length + 8 && Math.floor(f / 8) % 2 ? 1 : 0, color: C.gold }}>|</span></div></div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 646, textAlign: 'center' }}><Small at={8} size={38}>{sub}</Small></div></AbsoluteFill>;
};
/** 10 and 11: a slow clock over the hall */
export const Minutes: React.FC<{ d: number; n: number; word?: string; side?: 'left' | 'right' }> = ({ d, n, word = 'minutes', side = 'left' }) => {
  const f = useF(), k = pr(f, 0, d - 14, (x) => x), R = 190, L = 2 * Math.PI * R;
  return <AbsoluteFill style={{ opacity: leave(f, d) }}><Scrim side={side} o={0.95 * pr(f, 0, 14)} />
    <Col side={side} w={620}><div style={{ position: 'relative', width: 440, height: 440 }}>
      <svg width={440} height={440} style={{ position: 'absolute' }}><circle cx={220} cy={220} r={R} fill="none" stroke="rgba(243,235,221,0.28)" strokeWidth={4} /><circle cx={220} cy={220} r={R} fill="none" stroke={C.gold} strokeWidth={9} strokeDasharray={L} strokeDashoffset={L * (1 - (n / 60) * 5 * k)} transform="rotate(-90 220 220)" />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={220} y1={12} x2={220} y2={i % 3 ? 22 : 30} stroke={C.cream} strokeWidth={3} transform={`rotate(${i * 30} 220 220)`} />)}</svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}><Rise at={2} style={{ ...poster(210), lineHeight: 1 }}>{n}</Rise><Small at={8} size={40}>{word}</Small></div></div></Col></AbsoluteFill>;
};
/** 10: Los Angeles to Mumbai */
export const MapLine: React.FC<{ d: number; a: [number, number]; b: [number, number] }> = ({ d, a, b }) => {
  const f = useF(), k = pr(f, 8, Math.min(d - 20, 62), E.cam), z = 1 + 0.05 * (f / d), mx = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - 330;
  const pt = (t: number) => [0, 1].map((i) => (1 - t) * (1 - t) * a[i] + 2 * (1 - t) * t * [mx, my][i] + t * t * b[i]);
  const L = 60, path = Array.from({ length: L + 1 }, (_, i) => pt((i / L) * k)).map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' '), e = pt(k);
  return <AbsoluteFill style={{ background: C.ink, opacity: leave(f, d) }}><AbsoluteFill style={{ transform: `scale(${z})` }}><Img src={staticFile('images/hw/map.png')} style={{ width: W, height: H }} />
    <svg width={W} height={H} style={{ position: 'absolute' }}><path d={path} fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" /><circle cx={a[0]} cy={a[1]} r={11} fill={C.cream} /><circle cx={e[0]} cy={e[1]} r={11} fill={C.gold} /></svg>
    <div style={{ position: 'absolute', left: a[0] - 40, top: a[1] + 26, ...label(36) }}>Hollywood</div><div style={{ position: 'absolute', left: b[0] - 60, top: b[1] + 26, ...label(36), opacity: pr(f, 50, 62) }}>Mumbai</div></AbsoluteFill>
    <div style={{ position: 'absolute', left: M, bottom: 90 }}><Rise at={12} style={poster(170, C.gold)}>8,000+ miles</Rise></div></AbsoluteFill>;
};
/** 11: the date, alone in the dark */
export const DarkDate: React.FC<{ d: number; text: string; sub: string }> = ({ d, text, sub }) => {
  const f = useF();
  return <AbsoluteFill style={{ opacity: leave(f, d) }}><Scrim side="left" o={0.7 * pr(f, 0, 12)} /><Col side="left" w={1000} y={0.5}><Rise dur={18} style={poster(150)}>{text}</Rise><Small at={10} size={44} c={C.gold} style={{ marginTop: 12 }}>{sub}</Small></Col></AbsoluteFill>;
};

/** 12: the tally, three columns, text only, filled as it is counted. `ats` = frame per name */
export type TallyCol = { head: string; c: string; at: number; names: { t: string; at: number }[] };
export const Tally: React.FC<{ d: number; cols: TallyCol[] }> = ({ d, cols }) => {
  const f = useF();
  return <AbsoluteFill style={{ opacity: leave(f, d) }}><AbsoluteFill style={{ background: `linear-gradient(0deg, ${ink(0.94)} 0%, ${ink(0.86)} 30%, ${ink(0)} 62%)`, opacity: pr(f, 0, 14) }} />
    {cols.map((c, i) => { const n = c.names.filter((x) => f >= x.at).length; return (
      <div key={i} style={{ position: 'absolute', left: M + i * 590, top: 640, width: 550, opacity: f < c.at ? 0.3 * pr(f, 0, 14) : 1 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 20 }}><span style={{ ...poster(104, c.c), lineHeight: 1 }}>{n}</span><span style={poster(50, c.c)}>{c.head}</span></div>
        <Rule w={500} k={pr(f, c.at, c.at + 16)} c={c.c} style={{ margin: '10px 0 14px' }} />
        <div style={{ display: 'flex', flexWrap: 'wrap', columnGap: 30 }}>{c.names.map((x, j) => <Rise key={j} at={x.at} dur={11} style={{ ...poster(50), width: c.names.length > 3 ? 235 : 500 }}>{x.t}</Rise>)}</div></div>); })}</AbsoluteFill>;
};

/** 12: the eight cards land, one per phrase, then slide into ONE */
export type Land = { n: string; part: string; year: string; at: number };
const slot = (i: number) => ({ x: 70 + (i % 4) * 450, y: 118 + Math.floor(i / 4) * 440, r: [-2.4, 1.6, -1.1, 2.2, 1.8, -2, 1.2, -1.5][i] });
export const EightCards: React.FC<{ d: number; cards: Land[]; mergeAt?: number }> = ({ d, cards, mergeAt = 99999 }) => {
  const f = useF(), z = 1 + 0.045 * Math.min(1, f / d), S = 0.565, m = pr(f, mergeAt, mergeAt + 26, E.cam), grow = pr(f, mergeAt + 10, mergeAt + 34, E.in);
  return <AbsoluteFill style={{ background: C.ink, overflow: 'hidden' }}><Img src={staticFile('images/hw/table.jpg')} style={{ position: 'absolute', width: W, height: H, transform: `scale(${z + 0.02})`, opacity: 0.85 }} />
    <AbsoluteFill style={{ transform: `scale(${z})` }}>{cards.map((c, i) => { const s = slot(i), k = pr(f, c.at, c.at + 9, E.in), last = i === cards.length - 1; const cx = (W - CARD_W) / 2, cy = (H - CARD_H) / 2;
      return f < c.at ? null : <div key={i} style={{ position: 'absolute', left: 0, top: 0, width: CARD_W, height: CARD_H, transformOrigin: 'top left', opacity: last ? 1 : 1 - pr(f, mergeAt + 22, mergeAt + 27),
        transform: `translate(${mix(m, s.x, last ? mix(grow, W / 2 - (CARD_W * S) / 2, cx - 90) : W / 2 - (CARD_W * S) / 2)}px, ${mix(m, s.y - (1 - k) * 60, last ? mix(grow, H / 2 - (CARD_H * S) / 2, cy - 60) : H / 2 - (CARD_H * S) / 2)}px) rotate(${mix(m, s.r + (1 - k) * 5, last ? -1.2 : 0)}deg) scale(${mix(last ? grow : 0, S * mix(k, 1.16, 1), 1.24)})` }}>
        <CardFace n={m > 0.6 && last ? undefined : c.n} year={m > 0.6 && last ? '1984 to 2021' : c.year} part={m > 0.6 && last ? 'The same part' : 'The same part'}>
          {!(m > 0.6 && last) && <div style={{ position: 'absolute', right: 48, bottom: 34, textAlign: 'right', ...label(54, C.ink), fontWeight: 600, lineHeight: 1.1, width: 440 }}>{c.part}</div>}
        </CardFace></div>; })}</AbsoluteFill>
  </AbsoluteFill>;
};
/** end card: the question that goes to the comments */
export const EndQuestion: React.FC<{ d: number; ats: number[] }> = ({ d, ats }) => {
  const f = useF();
  return <AbsoluteFill style={{ opacity: leave(f, d) }}><Scrim side="full" o={0.55 * pr(f, 0, 14)} /><Col side="center" w={1728}><Rise at={ats[0]} style={poster(200)}>Who really</Rise><Rise at={ats[1]} style={poster(200, C.gold)}>made it?</Rise></Col></AbsoluteFill>;
};
/** 11: the first seven cards pass in one line, numbers only, one step per name */
export const CardRow: React.FC<{ d: number; ats: number[] }> = ({ d, ats }) => {
  const f = useF(), S = 0.62, step = CARD_W * S + 60, nums = [['1'], ['2'], ['3', '4'], ['5'], ['6', '7']]; let pos = 0; const order = nums.flat(), stops = nums.map((g) => { pos += g.length; return pos; });
  const p = stops.reduce((a, s, i) => a + (s - (i ? stops[i - 1] : 0)) * pr(f, ats[i], ats[i] + 11, E.in), 0);
  return <AbsoluteFill style={{ background: C.ink, overflow: 'hidden' }}><Img src={staticFile('images/hw/table.jpg')} style={{ position: 'absolute', width: W, height: H, opacity: 0.7, transform: `scale(${1.02 + 0.03 * (f / d)})` }} />
    {order.map((n, i) => <div key={i} style={{ position: 'absolute', left: 0, top: 0, transformOrigin: 'top left', transform: `translate(${W / 2 - (CARD_W * S) / 2 + (i + 1 - p) * step}px, ${392 + (i % 2 ? 14 : -10)}px) rotate(${i % 2 ? 1.6 : -1.8}deg) scale(${S})` }}><CardFace blank><div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...poster(330, C.red), lineHeight: 1, paddingTop: 40 }}>{n}</div></CardFace></div>)}</AbsoluteFill>;
};
