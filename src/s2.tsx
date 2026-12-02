import React from 'react';
import {AbsoluteFill} from 'remotion';
import {F, ORO, ROJO, VERDE, CIAN, Txt, Salto, Entre, Cartel, Marca, Mapa, useT, sube} from './base';
import {Tarjetas, Fauna, AntesDespues, Camellones, Pergamino, Filas, TarjetaFoto} from './comunes';

// e09 — Los pueblos del agua
export const E09: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Tarjetas titulo="LOS PUEBLOS DEL AGUA" items={['MOJEÑOS', 'TSIMANES', 'YURACARÉS', 'SIRIONÓS', 'MADIDI', 'PILÓN LAJAS']} /><Marca /></AbsoluteFill>;
};

// e10 — Fauna de un lugar que parece vacío
export const E10: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Fauna />
      <TarjetaFoto t={t} a={2.2} foto="jaguar.jpg" nombre="JAGUAR, BENI" />
      <Marca />
    </AbsoluteFill>
  );
};

// e11 — El láser que encontró lo que nadie vio
export const E11: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <AntesDespues reveloA={14} />
      <Salto t={t} a={30} b={48} x={80} y={850} s={56} c={ORO} w={1600}>NATURE, 2022 · PRÜMERS ET AL.</Salto>
      <Salto t={t} a={48} b={66} x={80} y={950} s={38} w={1600}>dos asentamientos: 147 y 315 hectáreas, con pirámides de hasta 22 m</Salto>
      <Marca />
    </AbsoluteFill>
  );
};

// e12 — Camellones, canales y calzadas
export const E12: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Camellones />
      <Salto t={t} a={30} b={48} x={90} y={200} s={36} w={1300}>cultura Casarabe · años 500 a 1400 d.C.</Salto>
      <TarjetaFoto t={t} a={3} foto="causeway_moxos.jpg" nombre="CALZADA PRECOLOMBINA" credito="Foto: Bruno Roux, CC BY-SA 4.0" x={1480} y={80} />
      <Marca />
    </AbsoluteFill>
  );
};

// e13 — Mil años de ingeniería perdida
export const E13: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Pergamino titulo="Mil años de ingeniería perdida" sub="redes de ciudades conectadas, siglo V-XV" />
      <Salto t={t} a={40} b={60} x={90} y={700} s={40} w={1400} c="#2b1d10">1617: misiones jesuitas · nace Trinidad</Salto>
      <Marca c="#2b1d10" />
    </AbsoluteFill>
  );
};

// e14 — La fiebre del caucho
export const E14: React.FC = () => {
  const t = useT();
  const gota = (t * 0.4) % 1;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#2a1c10, #120b05)'}}>
      <Txt x={90} y={60} s={62} f={F.titulo} c={ORO}>LA FIEBRE DEL CAUCHO</Txt>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d="M900 200 L1000 700 L800 700 Z" fill="#3b2a1a" />
        <path d={`M940 ${300 + gota * 380} q10 20 0 40 q-10 -20 0 -40`} fill="#1a1a1a" opacity={0.9} />
        <circle cx={940} cy={300 + gota * 400} r={10} fill="#1a1a1a" />
      </svg>
      <Salto t={t} a={18} b={40} x={80} y={820} s={48} w={1500}>trabajadores, dinero rápido — y violencia contra los indígenas</Salto>
      <Salto t={t} a={44} b={62} x={80} y={930} s={44} w={1500} c={ORO}>cuando el precio cayó, quedaron las vacas</Salto>
      <Marca />
    </AbsoluteFill>
  );
};

// e15 — Una economía hecha de vacío
const STATS_GANADO: [string, string][] = [['+3 MILLONES', 'de cabezas de vacuno'], ['8.000', 'ganaderos'], ['LA MAYORÍA', 'pequeños productores']];
export const E15: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#0b1020,#05070f)'}}>
      <Txt x={960} y={60} s={62} centro f={F.titulo} c={ORO} w={1700}>UNA ECONOMÍA HECHA DE VACÍO</Txt>
      {STATS_GANADO.map(([n, d], i) => {
        const k = sube(t, 1 + i * 1.6, 0.9);
        const x = 160 + i * 560;
        return (
          <div key={n} style={{position: 'absolute', left: x, top: 420, width: 480, opacity: k, transform: `translateY(${(1 - k) * 30}px)`, textAlign: 'center'}}>
            <div style={{fontFamily: F.titulo, fontSize: 58, color: '#fff'}}>{n}</div>
            <div style={{fontFamily: F.texto, fontSize: 30, color: '#cfd6ff', marginTop: 10}}>{d}</div>
          </div>
        );
      })}
      <Marca />
    </AbsoluteFill>
  );
};
