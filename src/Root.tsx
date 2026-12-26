import React from 'react';
import { Composition } from 'remotion';
import { AdultFilmsToHollywood, Props } from './Hollywood';
import props from './hw_props.json';
export const HollywoodRoot: React.FC = () => (
  <Composition id="AdultFilmsToHollywood" component={AdultFilmsToHollywood as any} durationInFrames={(props as any).totalF} fps={30} width={1920} height={1080} defaultProps={props as unknown as Props}
    calculateMetadata={({ props: p }: any) => ({ durationInFrames: p.totalF })} />
);
