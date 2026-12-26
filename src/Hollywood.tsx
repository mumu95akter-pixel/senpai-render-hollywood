// From Adult Films to Hollywood. Everything is placed by public/data/hw_props.json (tools/hw_build.py),
// which is built from timeline.json, vo_words.json and slot_map.json. No hand-typed frames.
import React from 'react';
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, E, H, W, ink } from './theme';
import { ensureFonts } from './fonts';
import { pr } from './kit';
import * as P from './pieces';
import * as S from './signature';
ensureFonts();

export type Shot = { from: number; dur: number; file: string | null; type: 'video' | 'photo' | 'card'; lead: number; focus: [number, number]; mode?: 'cover' | 'frame'; dir?: number; align?: 'left' | 'right' | 'center' };
export type Props = { totalF: number; vo: { file: string; from: number; dur: number }[]; bed: { file: string; from: number; dur: number }[]; scenes: { id: string; from: number; dur: number }[]; shots: Shot[]; overlays: { kind: string; from: number; dur: number; props: any }[]; transitions: number[] };

const KIND: Record<string, React.FC<any>> = {
  word: P.PosterWord, num: P.BigNumber, number: P.NumberCard, name: P.NameTag, quote: P.QuoteCard, card: P.CastingCard, blank: P.BlankCard, half: P.HalfCard, faye: P.FayeCard, counter: P.Counter, verdict: P.Verdict, wordmark: P.Wordmark,
  wall: S.PortraitWall, question: S.Question, castlist: S.CastList, filmframe: S.FilmFrame, marquees: S.Marquees, six: S.SixYears, seven: S.SevenLines, onlyname: S.OnlyTheName, stars: S.FourStars, script: S.ScriptPage, search: S.SearchBar, minutes: S.Minutes, map: S.MapLine, date: S.DarkDate, tally: S.Tally, eight: S.EightCards, end: S.EndQuestion, row: S.CardRow,
};
const Photo: React.FC<{ s: Shot }> = ({ s }) => {
  const f = useCurrentFrame(), k = interpolate(f, [0, s.dur], [0, 1], { extrapolateRight: 'clamp' });
  const z = (s.dir ?? 1) > 0 ? 1 + 0.055 * k : 1.055 - 0.055 * k, src = staticFile(s.file!), o = `${s.focus[0]}% ${s.focus[1]}%`;
  if (s.mode === 'frame') return (
    <AbsoluteFill style={{ background: C.ink }}>
      <div style={{ position: 'absolute', top: 40, bottom: 40, left: 0, right: 0, display: 'flex', justifyContent: s.align === 'left' ? 'flex-start' : s.align === 'right' ? 'flex-end' : 'center', padding: '0 150px' }}>
        <div style={{ height: '100%', border: `4px solid ${C.cream}`, overflow: 'hidden', maxWidth: 1480 }}><Img src={src} style={{ height: '100%', display: 'block', transform: `scale(${z})`, transformOrigin: o }} /></div>
      </div>
    </AbsoluteFill>);
  return <AbsoluteFill style={{ background: C.ink }}><Img src={src} style={{ width: W, height: H, objectFit: 'cover', objectPosition: o, transform: `scale(${z})`, transformOrigin: o }} /></AbsoluteFill>;
};
const Transition: React.FC<{ k: number }> = ({ k }) => {
  const f = useCurrentFrame(), D = 12, a = pr(f, 0, 6, E.out), b = pr(f, 6, D, E.in);
  if (k === 2) return <AbsoluteFill style={{ background: C.ink, opacity: f < 6 ? a : 1 - b }} />;
  if (k === 0) { // a card wipes across, right to left
    const x = f < 6 ? W * (1 - a) : -W * 1.02 * b;
    return <AbsoluteFill style={{ background: C.cream, transform: `translateX(${x}px)` }}><div style={{ position: 'absolute', left: 60, right: 60, top: 150, height: 4, background: C.red }} /></AbsoluteFill>;
  }
  const y = f < 6 ? H * (1 - a) : -H * b; // the film gate slides: frame line and sprockets
  return <AbsoluteFill style={{ background: C.ink, transform: `translateY(${y}px)` }}>{[30, W - 100].map((x) => Array.from({ length: 9 }, (_, i) => <div key={`${x}${i}`} style={{ position: 'absolute', left: x, top: 24 + i * 118, width: 70, height: 72, borderRadius: 12, background: C.cream }} />))}</AbsoluteFill>;
};
export const AdultFilmsToHollywood: React.FC<Props> = ({ vo, bed, scenes, shots, overlays, transitions }) => (
  <AbsoluteFill style={{ background: C.ink }}>
    {shots.map((s, i) => (
      <Sequence key={`s${i}`} from={s.from} durationInFrames={s.dur} premountFor={30}>
        {s.type === 'video' ? <OffthreadVideo src={staticFile(s.file!)} muted startFrom={s.lead} style={{ width: W, height: H, objectFit: 'cover' }} /> : s.type === 'photo' ? <Photo s={s} /> : <AbsoluteFill style={{ background: C.ink }} />}
      </Sequence>))}
    {overlays.map((o, i) => { const X = KIND[o.kind]; if (!X) throw new Error(`unknown overlay ${o.kind}`); return (
      <Sequence key={`o${i}`} from={o.from} durationInFrames={o.dur}><X {...o.props} d={o.dur} /></Sequence>); })}
    {scenes.slice(1).map((s, i) => <Sequence key={`t${i}`} from={s.from - 6} durationInFrames={12}><Transition k={transitions[i]} /></Sequence>)}
    {vo.map((a, i) => <Sequence key={`v${i}`} from={a.from} durationInFrames={a.dur}><Audio src={staticFile(a.file)} /></Sequence>)}
    {bed.map((a, i) => <Sequence key={`b${i}`} from={a.from} durationInFrames={a.dur}><Audio src={staticFile(a.file)} /></Sequence>)}
  </AbsoluteFill>
);
