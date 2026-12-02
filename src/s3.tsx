import React from 'react';
import {AbsoluteFill} from 'remotion';
import {F, ORO, ROJO, VERDE, CIAN, Txt, Salto, Entre, Cartel, Campana, Marca, Mapa, useT, sube} from './base';
import {Globo, Filas, Camellones, TarjetaFoto} from './comunes';

// e16 — Un pariente al otro lado de la frontera
export const E16: React.FC = () => {
  const t = useT();
  const k = sube(t, 0.5, 1.2);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{width: `${50 * k}%`, overflow: 'hidden'}}>
        <Mapa t={t} cam={[[0, -65.3, -14.5, 2]]} relleno={(n) => (n === 'El Beni' ? 'rgba(255,200,61,.35)' : 'none')} vineta={0} />
        <Txt x={60} y={60} s={46} f={F.titulo} c={ORO}>BENI (BOLIVIA)</Txt>
        <Txt x={60} y={140} s={30} w={600}>pistas de tierra, avionetas</Txt>
      </AbsoluteFill>
      <AbsoluteFill style={{left: `${50 * k}%`, width: `${50 * k}%`, overflow: 'hidden', background: 'linear-gradient(#123018,#1e5027)'}}>
        <Txt x={60} y={60} s={46} f={F.titulo} c={CIAN}>PANTANAL (BRASIL)</Txt>
        <Txt x={60} y={140} s={30} w={600}>carreteras y turismo de naturaleza</Txt>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: `${50 * k}%`, top: 0, width: 6, height: 1080, background: '#fff', transform: 'translateX(-3px)'}} />
      <Salto t={t} a={30} b={50} x={960} y={950} centro s={42} w={1500}>misma geografía · distinta inversión</Salto>
      <Marca />
    </AbsoluteFill>
  );
};
// e17 — Cuando el agua vuelve a cobrar
const VACA = 'M-40 10 Q-50 -18 -20 -22 Q0 -34 20 -22 Q50 -18 40 10 Q46 24 30 26 L30 36 L20 36 L20 28 L-20 28 L-20 36 L-30 36 L-30 26 Q-46 24 -40 10Z';
export const E17: React.FC = () => {
  const t = useT();
  const nivel = 900 - sube(t, 6, 24) * 420;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#2a1012,#0a0506)'}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d="M520 760 L520 560 L700 560 L700 500 L880 560 L880 760 Z" fill="#3a2a1a" stroke="#1a1008" strokeWidth={4} />
        {[260, 460, 1120, 1340, 1560].map((x, i) => (
          <path key={i} d={VACA} fill="#5a3a22" transform={`translate(${x} ${820 - (i % 2) * 20}) scale(1.1)`} opacity={nivel < 820 - (i % 2) * 20 + 10 ? 0.5 : 1} />
        ))}
        <rect x={0} y={nivel} width={1920} height={1080 - nivel} fill="#8a1d2a" opacity={0.78} />
        <rect x={0} y={nivel} width={1920} height={14} fill="#ff5a66" opacity={0.6} />
      </svg>
      <Salto t={t} a={0.3} b={13} x={80} y={90} s={58} w={1500}>LA INUNDACIÓN VUELVE A COBRAR</Salto>
      <Salto t={t} a={13} b={34} x={80} y={850} s={70} c={ROJO} w={1500}>+100.000 CABEZAS DE GANADO PERDIDAS</Salto>
      <Salto t={t} a={44} b={56} x={80} y={960} s={38} w={1400}>un tramo de carretera cortado deja sin diésel a varios municipios</Salto>
      <TarjetaFoto t={t} a={34} foto="poopo.jpg" nombre="LAGO POOPÓ, BOLIVIA" x={1480} y={120} />
      <Campana t={t} a={0} />
      <Marca />
    </AbsoluteFill>
  );
};

// e18 — La autonomía que nadie resuelve
const MEDIA_LUNA: [string, number, number][] = [['Santa Cruz', -63.2, -17.8], ['El Beni', -65.3, -14.5], ['Tarija', -64.7, -21.5], ['Pando', -67.1, -11.0]];
export const E18: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Mapa t={t} cam={[[0, -62.2, -17.8, 1.7], [18, -65.3, -14.5, 1.35], [38, -64.7, -21.5, 1.5], [58, -65, -15.5, 1.15]]}
        deps relleno={(n) => (['Santa Cruz', 'El Beni', 'Tarija', 'Pando'].includes(n) ? 'rgba(56,217,255,.28)' : 'none')}
        html={(v) => <>{MEDIA_LUNA.map(([n, lon, lat], i) => {
          const xy = v.pt(lon, lat);
          const k = sube(t, 1.2 + i * 1.4, 0.6);
          return <div key={n} style={{position: 'absolute', left: xy[0], top: xy[1], transform: 'translate(-50%,-50%)', opacity: k, fontFamily: F.titulo, fontSize: 36, color: CIAN, textShadow: '0 2px 6px #000', textTransform: 'uppercase'}}>{n}</div>;
        })}</>} />
      <Cartel t={t} a={0.3} b={11} x={80} y={850} w={1500} s={44}>Santa Cruz, Beni, Tarija y Pando exigieron más autonomía frente a La Paz, sobre todo desde 2006</Cartel>
      <Marca />
    </AbsoluteFill>
  );
};

// e19 — El giro
export const E19: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Globo titulo="EL GIRO" />
      <Salto t={t} a={18} b={48} x={80} y={700} s={44} w={1500}>no es imposible vivir aquí: dejamos de construir a esa escala</Salto>
      <Marca />
    </AbsoluteFill>
  );
};

// e20 — Lo que enseña un camellón de mil años
export const E20: React.FC = () => (
  <AbsoluteFill>
    <Camellones titulo="UN MANUAL DE HACE MIL AÑOS" />
    <Marca />
  </AbsoluteFill>
);

// e21 — La respuesta (síntesis)
export const E21: React.FC = () => {
  const t = useT();
  const causas: [string, string][] = [['RELIEVE', 'sin desnivel'], ['CLIMA', '6 meses de lluvia'], ['SUELO', 'no drena'], ['HISTORIA', 'se perdió la ingeniería'], ['ECONOMÍA', 'ganado extensivo']];
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#0b1020,#05070f)'}}>
      <Txt x={960} y={60} s={70} centro f={F.titulo} c={ORO}>LA RESPUESTA</Txt>
      {causas.map(([n, d], i) => {
        const k = sube(t, 2 + i * 6, 1.2);
        const x = 160 + (i % 3) * 580, y = 260 + Math.floor(i / 3) * 360;
        return (
          <div key={n} style={{position: 'absolute', left: x, top: y, width: 500, opacity: k, transform: `translateY(${(1 - k) * 30}px)`, background: 'rgba(255,255,255,.06)', border: `2px solid ${ORO}`, borderRadius: 16, padding: 24}}>
            <div style={{fontFamily: F.titulo, fontSize: 44, color: '#fff'}}>{n}</div>
            <div style={{fontFamily: F.texto, fontSize: 28, color: '#cfd6ff', marginTop: 8}}>{d}</div>
          </div>
        );
      })}
      <Marca />
    </AbsoluteFill>
  );
};

// e22 — Cierre
export const E22: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Mapa t={t} cam={[[0, -65.3, -14.5, 1.6]]} relleno={(n) => (n === 'El Beni' ? 'rgba(255,200,61,.75)' : 'none')} />
      <Cartel t={t} a={0.3} b={25} x={210} y={170} w={1500} s={54}>¿Qué le haría falta al Beni para intentarlo otra vez?</Cartel>
      <Campana t={t} a={8} />
      <Marca />
    </AbsoluteFill>
  );
};
