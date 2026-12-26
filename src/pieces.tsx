// The recurring pieces: words, numbers, quotes, tags, the casting card, the verdict stamp, the tally.
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { C, E, F, H, M, T, W, ink, label, poster, quote } from './theme';
import { Col, Rise, Rule, Scrim, Side, Small, Spoken, Strike, Word, leave, mix, pr, useF } from './kit';

/** one poster word or line, landing on the spoken word */
export const PosterWord: React.FC<{ d: number; text: string[]; side?: Side; size?: number; y?: number; c?: string; sub?: string; ats?: number[]; scrim?: number; w?: number; hard?: boolean }> =
  ({ d, text, side = 'left', size = 190, y = 0.5, c = C.cream, sub, ats, scrim = 1, w, hard }) => {
    const f = useF(), o = leave(f, d);
    return (
      <AbsoluteFill style={{ opacity: hard ? 1 : o }}>
        {scrim > 0 && <Scrim side={side === 'center' ? 'full' : side} o={scrim * (hard ? 1 : pr(f, 0, 12))} />}
        <Col side={side} y={y} w={w ?? (side === 'center' ? W - 2 * M : 860)}>
          {text.map((t, i) => <Rise key={i} at={ats ? ats[i] : i * 4} dur={hard ? 1 : 14} style={poster(size, c)}>{t}</Rise>)}
          {sub && <Small at={(ats ? ats[ats.length - 1] : 0) + 10} style={{ marginTop: 20 }} size={36}>{sub}</Small>}
        </Col>
      </AbsoluteFill>
    );
  };

const Digit: React.FC<{ n: number; at: number; size: number }> = ({ n, at, size }) => {
  const k = pr(useF(), at, at + 18, E.in), h = size * 1.2;
  return (
    <span style={{ display: 'inline-block', height: h, overflow: 'hidden', verticalAlign: 'top' }}>
      <span style={{ display: 'block', transform: `translateY(${-(n + 2) * h * k}px)` }}>
        {Array.from({ length: n + 3 }, (_, i) => <span key={i} style={{ display: 'block', height: h, lineHeight: `${h}px`, textAlign: 'center' }}>{(i + 8) % 10}</span>)}
      </span>
    </span>
  );
};
/** digits roll and settle on the spoken word */
export const BigNumber: React.FC<{ d: number; value: string; side?: Side; size?: number; y?: number; above?: string; below?: string; c?: string; scrim?: number }> =
  ({ d, value, side = 'left', size = 210, y = 0.5, above, below, c = C.gold, scrim = 1 }) => {
    const f = useF(); let n = 0;
    return (
      <AbsoluteFill style={{ opacity: leave(f, d) }}>
        {scrim > 0 && <Scrim side={side === 'center' ? 'full' : side} o={scrim * pr(f, 0, 12)} />}
        <Col side={side} y={y} w={side === 'center' ? W - 2 * M : 980}>
          {above && <Small size={36} style={{ marginBottom: 6 }}>{above}</Small>}
          <div style={{ ...poster(size, c), lineHeight: 1.2, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
            {value.split('').map((ch, i) => /\d/.test(ch) ? <Digit key={i} n={+ch} at={n++ * 1.5} size={size} /> : <span key={i} style={{ display: 'inline-block', height: size * 1.2, lineHeight: `${size * 1.2}px`, verticalAlign: 'top', whiteSpace: 'pre', opacity: pr(f, 0, 8) }}>{ch}</span>)}
          </div>
          {below && <Small at={10} size={36} style={{ marginTop: 4 }}>{below}</Small>}
        </Col>
      </AbsoluteFill>
    );
  };

/** "Number ten": the number rises behind a mask over moving footage, then the name */
export const NumberCard: React.FC<{ d: number; n: string; name: string; nameAt: number; side?: Side }> = ({ d, n, name, nameAt, side = 'left' }) => {
  const f = useF();
  return (
    <AbsoluteFill style={{ opacity: leave(f, d) }}>
      <Scrim side={side} o={pr(f, 0, 10)} />
      <Col side={side} w={820} y={0.52}>
        <Rise at={0} dur={16} style={{ ...poster(470, C.gold), lineHeight: 1.0, marginLeft: -12 }}>{n}</Rise>
        <Rule w={300} k={pr(f, Math.max(4, nameAt - 6), nameAt + 10)} c={C.cream} style={{ margin: '14px 0 20px' }} />
        <Rise at={nameAt} style={poster(96)}>{name}</Rise>
      </Col>
    </AbsoluteFill>
  );
};

/** first time somebody else is named: a thin line, the name, one fact. No box. */
export const NameTag: React.FC<{ d: number; name: string; fact: string; side?: Side }> = ({ d, name, fact, side = 'left' }) => {
  const f = useF(), o = leave(f, d);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Scrim side="bottom" o={0.85 * pr(f, 0, 12)} />
      <div style={{ position: 'absolute', bottom: M, ...(side === 'right' ? { right: M, width: 720 } : { left: M, width: 900 }) }}>
        <Rule w={140} k={pr(f, 0, 14)} style={{ marginBottom: 18 }} />
        <Rise at={3} style={poster(64)}>{name}</Rise>
        <Small at={8} size={32} style={{ marginTop: 6 }}>{fact}</Small>
      </div>
    </AbsoluteFill>
  );
};

/** the real person on one side, their words on the other */
export const QuoteCard: React.FC<{ d: number; words: Word[]; by?: string; side?: Side; size?: number; w?: number; plain?: boolean; y?: number; dim?: number }> = ({ d, words, by, side = 'left', size = 64, w = 800, plain, y = 0.5, dim = 0 }) => {
  const f = useF();
  return (
    <AbsoluteFill style={{ opacity: leave(f, d) }}>
      {dim > 0 && <Scrim side="full" o={dim * pr(f, 0, 14)} />}<Scrim side={side} o={pr(f, 0, 14)} />
      <Col side={side} w={w} y={y}>
        {!plain && <Rule w={90} k={pr(f, 0, 14)} style={{ marginBottom: 30 }} />}
        {plain
          ? <div style={{ ...label(46), lineHeight: 1.42, opacity: pr(f, 0, 18) }}>{words.map((x) => x.t).join(' ')}</div>
          : <Spoken words={words} style={quote(size)} />}
        {by && <Small at={words[words.length - 1].f + 6 > d - 50 ? 14 : words[words.length - 1].f + 6} size={32} c={C.gold} style={{ marginTop: 28 }}>{by}</Small>}
      </Col>
    </AbsoluteFill>
  );
};

/** THE CASTING CARD: always the same card, the same move, the same place (M3) */
export const CARD_W = 760, CARD_H = 456;
export const CardFace: React.FC<{ n?: string; year?: string; part?: string; warm?: number; blank?: boolean; children?: React.ReactNode; dim?: number }> = ({ n, year, part = 'THE SAME PART', warm = 0, blank, children }) => (
  <div style={{ position: 'relative', width: CARD_W, height: CARD_H }}>
    <Img src={staticFile('images/hw/card.png')} style={{ position: 'absolute', left: -20, top: -20, width: CARD_W + 40, height: CARD_H + 40 }} />
    {warm > 0 && <Img src={staticFile('images/hw/card_gold.png')} style={{ position: 'absolute', left: -20, top: -20, width: CARD_W + 40, height: CARD_H + 40, opacity: warm }} />}
    {!blank && <>
      <div style={{ position: 'absolute', left: 52, top: 36, ...label(30, C.ink), fontWeight: 600 }}>PART</div>
      <div style={{ position: 'absolute', right: 52, top: 36, ...label(30, C.ink), fontWeight: 600 }}>{year}</div>
      <div style={{ position: 'absolute', left: 52, top: 150, ...poster(100, C.ink), whiteSpace: 'nowrap' }}>{part}</div>
      {n && <div style={{ position: 'absolute', left: 52, bottom: 26, ...poster(92, C.red), lineHeight: 1 }}>No. {n}</div>}
    </>}
    {children}
  </div>
);
const CARD_X = W - M - CARD_W, CARD_Y = H - 130 - CARD_H;
export const cardMove = (f: number) => { const k = pr(f, 0, 14); return { x: mix(k, W + 60, CARD_X), r: mix(k, 7, -1.6) }; };
export const CastingCard: React.FC<{ d: number; n: string; year: string }> = ({ d, n, year }) => {
  const f = useF(), m = cardMove(f), out = pr(f, d - T.out, d - 1, E.out);
  return (
    <AbsoluteFill>
      <Scrim side="right" o={0.6 * pr(f, 0, 10) * (1 - out)} />
      <div style={{ position: 'absolute', left: 0, top: CARD_Y, transform: `translate(${m.x}px, ${out * 90}px) rotate(${m.r}deg)`, opacity: 1 - out }}><CardFace n={n} year={year} /></div>
    </AbsoluteFill>
  );
};
/** the blank one, face down, in the cold open */
export const BlankCard: React.FC<{ d: number }> = ({ d }) => {
  const f = useF(), m = cardMove(f), out = pr(f, d - T.out, d - 1, E.out);
  return (
    <AbsoluteFill><Scrim side="right" o={0.55 * pr(f, 0, 10) * (1 - out)} />
      <div style={{ position: 'absolute', left: 0, top: CARD_Y, transform: `translate(${m.x}px, ${out * 90}px) rotate(${m.r}deg)`, opacity: 1 - out }}><CardFace blank /></div>
    </AbsoluteFill>
  );
};
/** scene_09: the ninth card starts to come in and stops halfway */
export const HalfCard: React.FC<{ d: number; year: string }> = ({ d, year }) => {
  const f = useF(), k = pr(f, 0, 12, E.cam), out = pr(f, d - T.out, d - 1, E.out);
  return (
    <AbsoluteFill><Scrim side="right" o={0.5 * k * (1 - out)} />
      <div style={{ position: 'absolute', left: 0, top: CARD_Y, transform: `translate(${mix(k, W + 60, W - CARD_W * 0.52)}px, 0px) rotate(${mix(k, 7, 3)}deg)`, opacity: 1 - out }}><CardFace n="9" year={year} /></div>
    </AbsoluteFill>
  );
};
/** ... and then somebody rewrites it. strikeAt / nameAt are the spoken frames */
export const FayeCard: React.FC<{ d: number; strikeAt: number; nameAt: number; year: string; from?: number; still?: boolean }> = ({ d, strikeAt, nameAt, year, still }) => {
  const f = useF(), out = pr(f, d - T.out, d - 1, E.out), k = still ? 1 : pr(f, 0, 14);
  const warm = still ? 1 : pr(f, nameAt, nameAt + 22, E.cam);
  return (
    <AbsoluteFill><Scrim side="right" o={0.6 * k * (1 - out)} />
      <div style={{ position: 'absolute', left: 0, top: CARD_Y, transform: `translate(${mix(k, W - CARD_W * 0.52, CARD_X)}px, ${out * 90}px) rotate(${mix(k, 3, -1.6)}deg)`, opacity: 1 - out }}>
        <CardFace year={year} warm={warm}>
          <Strike w={500} at={still ? -20 : strikeAt} c={C.ink} style={{ left: 56, top: 188 }} t={8} />
          <div style={{ position: 'absolute', left: 60, top: 268, fontFamily: F.quote, fontStyle: 'italic', fontWeight: 700, fontSize: 132, lineHeight: 1, color: C.ink, clipPath: `inset(-20px ${(1 - (still ? 1 : pr(f, nameAt, nameAt + 16, E.cam))) * 100}% -40px -20px)` }}>Faye</div>
        </CardFace>
      </div>
    </AbsoluteFill>
  );
};
/** small counter, top right, 3 s after each card */
export const Counter: React.FC<{ d: number; n: number; from?: number }> = ({ d, n, from }) => {
  const f = useF(), start = from ?? n, span = Math.max(1, n - start);
  const cur = from === undefined ? n : Math.min(n, start + Math.floor(pr(f, 6, d - 40, (x) => x) * (span + 0.999)));
  return (
    <AbsoluteFill><AbsoluteFill style={{ background: `radial-gradient(900px 420px at 100% 0%, ${ink(0.78)} 0%, ${ink(0.5)} 45%, ${ink(0)} 100%)`, opacity: leave(f, d) * pr(f, 0, T.in) }} />
    <div style={{ position: 'absolute', right: M, top: 72, textAlign: 'right', opacity: leave(f, d) * pr(f, 0, T.in), display: 'flex', alignItems: 'center', gap: 20 }}>
      <span style={{ ...label(30), textShadow: `0 0 14px ${ink(0.9)}` }}>The same part</span>
      <span style={{ ...poster(84, C.gold), lineHeight: 1 }}>{cur}</span>
    </div></AbsoluteFill>
  );
};

/** THE VERDICT STAMP and the row of ten marks (M4) */
const MARK: Record<string, string> = { out: C.red, half: C.gold, made: C.cream };
export const Marks: React.FC<{ row: string[]; at: number; w?: number }> = ({ row, at }) => {
  const f = useF();
  return (
    <div style={{ display: 'flex', gap: 14 }}>
      {Array.from({ length: 10 }, (_, i) => {
        const v = row[i], last = i === row.length - 1, k = v ? (last ? pr(f, at, at + 10) : 1) : 0;
        return <div key={i} style={{ width: 46, height: 14, border: `2px solid ${v ? MARK[v] : 'rgba(243,235,221,0.45)'}`, position: 'relative' }}>
          <div style={{ position: 'absolute', inset: 0, background: v ? MARK[v] : 'transparent', transformOrigin: 'left', transform: `scaleX(${k})` }} /></div>;
      })}
    </div>
  );
};
export const Verdict: React.FC<{ d: number; kind: 'out' | 'half' | 'made'; row: string[]; side?: Side; y?: number }> = ({ d, kind, row, side = 'left', y = 0.66 }) => {
  const f = useF(), k = pr(f, 0, 5, E.out), o = leave(f, d);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Scrim side={side} o={0.9 * pr(f, 0, 6)} />
      <Col side={side} w={760} y={y}>
        <Img src={staticFile(`images/hw/stamp_${kind}.png`)} style={{ display: 'block', width: 760, marginLeft: -10, opacity: pr(f, 0, 2), transform: `scale(${mix(k, 1.25, 1)}) rotate(-4deg)` }} />
        <div style={{ marginTop: 30, marginLeft: 26, opacity: pr(f, 8, 20) }}><Marks row={row} at={14} /></div>
      </Col>
    </AbsoluteFill>
  );
};
export const Wordmark: React.FC<{ d: number }> = ({ d }) => {
  const f = useF();
  return <AbsoluteFill style={{ opacity: leave(f, d) }}><Scrim side="bottom" o={0.7} />
    <div style={{ position: 'absolute', left: M, bottom: M }}><Rule w={92} k={pr(f, 0, 14)} style={{ marginBottom: 16 }} /><Rise at={2} style={{ ...poster(62), letterSpacing: '0.14em' }}>Senpai</Rise></div></AbsoluteFill>;
};
