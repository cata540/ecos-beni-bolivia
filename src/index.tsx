import React from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import {TL, inicios, sube} from './base';
import {E01, E02, E03, E04, E05, E06, E07, E08} from './s1';
import {E09, E10, E11, E12, E13, E14, E15} from './s2';
import {E16, E17, E18, E19, E20, E21, E22} from './s3';

const ESCENAS = [E01, E02, E03, E04, E05, E06, E07, E08, E09, E10, E11, E12, E13, E14, E15, E16, E17, E18, E19, E20, E21, E22];
// transiciones: distintas de las usadas en Esequibo, España vacía y Amazonía de Perú
const TIPOS = ['cortina', 'barrido', 'persiana', 'circulo', 'diagonal'];
const SOLAPE = 18;

const Entrada: React.FC<{tipo: string; children: React.ReactNode}> = ({tipo, children}) => {
  const f = useCurrentFrame();
  const k = sube(f / 30, 0, SOLAPE / 30);
  if (k >= 1 || tipo === 'ninguna') return <AbsoluteFill>{children}</AbsoluteFill>;
  const estilo: React.CSSProperties =
    tipo === 'cortina' ? {clipPath: `inset(0 ${100 - k * 100}% 0 0)`} :
    tipo === 'barrido' ? {transform: `translateX(${(1 - k) * 100}%)`} :
    tipo === 'persiana' ? {clipPath: `polygon(0 0,100% 0,100% ${k * 100}%,0 ${k * 100}%)`} :
    tipo === 'circulo' ? {clipPath: `circle(${k * 80}% at 50% 50%)`} :
    {transform: `translate(${(1 - k) * 60}%, ${(1 - k) * 60}%)`};
  return <AbsoluteFill style={estilo}>{children}</AbsoluteFill>;
};

const Video: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Audio src={staticFile('mezcla.m4a')} />
    {ESCENAS.map((E, i) => (
      <Sequence key={i} from={inicios[i]} durationInFrames={Math.round(TL[i].dur * 30) + (i < ESCENAS.length - 1 ? SOLAPE : 0)} name={TL[i].id}>
        <Entrada tipo={i === 0 ? 'ninguna' : TIPOS[(i - 1) % TIPOS.length]}><E /></Entrada>
      </Sequence>
    ))}
  </AbsoluteFill>
);

registerRoot(() => <Composition id="Beni" component={Video} durationInFrames={inicios[inicios.length - 1]} fps={30} width={1920} height={1080} />);
