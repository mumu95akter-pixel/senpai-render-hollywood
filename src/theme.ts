// AdultFilmsToHollywood: the only place where colours, type, grid and timing values live (M2).
import { Easing } from 'remotion';
export const W = 1920, H = 1080, FPS = 30, M = 96;
export const C = { ink: '#0D0C0F', cream: '#F3EBDD', gold: '#D9A441', red: '#B23A35' };
export const ink = (a: number) => `rgba(13,12,15,${a})`;
export const F = { poster: 'HWOswald', label: 'HWInter', quote: 'HWPlayfairItalic' };
export const E = { in: Easing.bezier(0.16, 1, 0.3, 1), out: Easing.bezier(0.5, 0, 0.9, 0.4), cam: Easing.bezier(0.33, 0, 0.67, 1) };
export const T = { in: 15, out: 9 };
export const poster = (size: number, color = C.cream): React.CSSProperties => ({ fontFamily: F.poster, fontWeight: 600, fontSize: size, lineHeight: 1.04, letterSpacing: '0.005em', color, textTransform: 'uppercase' });
export const label = (size = 32, color = C.cream): React.CSSProperties => ({ fontFamily: F.label, fontWeight: 500, fontSize: size, lineHeight: 1.3, letterSpacing: '0.02em', color });
export const quote = (size = 62, color = C.cream): React.CSSProperties => ({ fontFamily: F.quote, fontStyle: 'italic', fontWeight: 500, fontSize: size, lineHeight: 1.22, color });
