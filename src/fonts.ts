import { continueRender, delayRender, staticFile } from 'remotion';
import { F } from './theme';
let started = false;
export const ensureFonts = () => {
  if (started || typeof document === 'undefined') return;
  started = true;
  const h = delayRender('hollywood fonts');
  Promise.all([
    new FontFace(F.poster, `url(${staticFile('fonts/Oswald.ttf')})`, { weight: '200 700' }),
    new FontFace(F.label, `url(${staticFile('fonts/Inter.ttf')})`, { weight: '100 900' }),
    new FontFace(F.quote, `url(${staticFile('fonts/PlayfairDisplay-Italic.ttf')})`, { weight: '400 900', style: 'italic' }),
  ].map((f) => f.load().then((x) => document.fonts.add(x)))).then(() => continueRender(h));
};
