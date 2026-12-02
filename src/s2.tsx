import React from 'react';
import {AbsoluteFill} from 'remotion';
import {F, ORO, ROJO, VERDE, CIAN, Txt, Salto, Entre, Cartel, Marca, Mapa, useT, sube, entra} from './base';
import {TarjetaFoto} from './comunes';

const BENI_LON = -65.3, BENI_LAT = -14.5;

// e09 — Los pueblos del agua
export const E09: React.FC = () => {
  const t = useT();
  const items = ['MOJEÑOS', 'TSIMANES', 'YURACARÉS', 'SIRIONÓS', 'MADIDI', 'PILÓN LAJAS'];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Mapa t={t} cam={[[0, BENI_LON, BENI_LAT, 1.9], [20, BENI_LON - 0.6, BENI_LAT - 0.8, 2.2]]}
        relleno={(n) => (n === 'El Beni' ? 'rgba(130,70,200,.3)' : 'none')} vineta={0.45} />
      <Txt x={960} y={70} s={78} centro f={F.titulo} c="#fff" sombra="0 8px 0 rgba(0,0,0,.5)">LOS PUEBLOS DEL AGUA</Txt>
      {items.map((n, i) => {
        const k = sube(t, 0.4 + i * 0.5, 0.7);
        const x = 180 + (i % 3) * 560, y = 320 + Math.floor(i / 3) * 340;
        return (
          <div key={n} style={{position: 'absolute', left: x, top: y, width: 480, padding: '24px 30px', background: 'rgba(10,8,25,.55)', borderRadius: 18, border: '3px solid #fff', opacity: k, transform: `translateY(${(1 - k) * 30}px)`}}>
            <div style={{fontFamily: F.titulo, fontSize: 44, color: '#fff'}}>{n}</div>
          </div>
        );
      })}
      <Marca />
    </AbsoluteFill>
  );
};

// e10 — Fauna de un lugar que parece vacío
export const E10: React.FC = () => {
  const t = useT();
  const bicho = (nombre: string, x: number, y: number, a: number, c: string, d: string) => {
    const k = entra(t, a);
    return (
      <g transform={`translate(${x} ${y}) scale(${k})`} opacity={k}>
        <path d={d} fill={c} />
        <text y={140} textAnchor="middle" fontFamily={F.titulo} fontSize={32} fill="#fff" stroke="#000" strokeWidth={4} style={{paintOrder: 'stroke'}}>{nombre}</text>
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Mapa t={t} cam={[[0, BENI_LON, BENI_LAT, 1.9], [20, BENI_LON, BENI_LAT, 2.2]]}
        relleno={(n) => (n === 'El Beni' ? 'rgba(20,80,110,.3)' : 'none')} vineta={0.4} />
      <Txt x={960} y={60} s={62} centro f={F.titulo} c={CIAN}>FAUNA DE UN LUGAR «VACÍO»</Txt>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {bicho('BUFEO', 420, 560, 0.3, '#b9c7d6', 'M-90 0 Q0 -60 90 0 Q40 30 0 20 Q-40 30 -90 0Z')}
        {bicho('JAGUAR', 960, 560, 0.9, ORO, 'M-100 20 Q-60 -40 0 -40 Q60 -40 100 20 Q60 40 0 40 Q-60 40 -100 20Z')}
        {bicho('CAPIBARA', 1500, 560, 1.5, '#9a6b3d', 'M-110 10 Q-70 -36 0 -34 Q80 -34 110 10 Q60 40 0 40 Q-60 40 -110 10Z')}
      </svg>
      <TarjetaFoto t={t} a={2.2} foto="jaguar.jpg" nombre="JAGUAR, BENI" />
      <Marca />
    </AbsoluteFill>
  );
};

// e11 — El láser que encontró lo que nadie vio
export const E11: React.FC = () => {
  const t = useT();
  const k = sube(t, 14, 1);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Mapa t={t} cam={[[0, BENI_LON, BENI_LAT, 2.0], [20, BENI_LON, BENI_LAT, 2.6]]}
        relleno={(n) => (n === 'El Beni' ? `rgba(255,200,61,${0.15 + k * 0.25})` : 'none')} vineta={0.4} />
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: k}}>
        <path d="M700 760 h420 v-150 h-200 v-100 h-120 v100 h-100 Z" fill="none" stroke={ORO} strokeWidth={5} />
        <path d="M740 760 L1200 500" stroke={ORO} strokeWidth={4} opacity={0.8} />
        <path d="M740 790 L1260 540" stroke={ORO} strokeWidth={4} opacity={0.8} />
        <circle cx={950} cy={630} r={14} fill={ORO} />
      </svg>
      <Txt x={960} y={60} s={60} centro f={F.titulo} op={1 - k} c="#bfe3c6">SELVA, VISTA DESDE ARRIBA</Txt>
      <Txt x={960} y={60} s={60} centro f={F.titulo} op={k} c={ORO}>LO QUE EL LÁSER REVELÓ</Txt>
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
    <AbsoluteFill style={{background: '#000'}}>
      <Mapa t={t} cam={[[0, BENI_LON, BENI_LAT, 2.1], [20, BENI_LON + 0.4, BENI_LAT, 2.4]]}
        relleno={(n) => (n === 'El Beni' ? 'rgba(90,150,60,.28)' : 'none')} />
      <Txt x={90} y={60} s={62} f={F.titulo} c={ORO}>CAMELLONES, CANALES Y CALZADAS</Txt>
      <svg width={760} height={420} style={{position: 'absolute', left: 90, bottom: 90}}>
        <rect x={0} y={320} width={760} height={100} fill="#3a2a16" opacity={0.92} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <path d={`M${20 + i * 260} 320 h190 v-70 h-190 Z`} fill="#6b4a26" stroke="#2b1d10" strokeWidth={2} />
            <rect x={20 + i * 260 + 8} y={240} width={174} height={16} fill="#4f8a3a" opacity={sube(t, 1 + i * 0.6, 1.2)} />
          </g>
        ))}
        {[0, 1].map((i) => <path key={i} d={`M${150 + i * 260} 420 V330`} stroke="#5fd0ff" strokeWidth={8} opacity={0.8} />)}
      </svg>
      <Salto t={t} a={30} b={48} x={90} y={200} s={36} w={1300}>cultura Casarabe · años 500 a 1400 d.C.</Salto>
      <TarjetaFoto t={t} a={3} foto="causeway_moxos.jpg" nombre="CALZADA PRECOLOMBINA" x={1480} y={80} />
      <Marca />
    </AbsoluteFill>
  );
};

// e13 — Mil años de ingeniería perdida
export const E13: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Mapa t={t} cam={[[0, BENI_LON, BENI_LAT, 1.9], [20, BENI_LON - 0.5, BENI_LAT + 0.4, 2.2]]}
        relleno={(n) => (n === 'El Beni' ? 'rgba(180,140,60,.3)' : 'none')} vineta={0.4} />
      <div style={{position: 'absolute', left: 80, top: 100, width: 760, padding: '28px 34px', background: 'rgba(217,196,147,.92)', borderRadius: 10, boxShadow: '0 14px 40px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: F.antigua, fontSize: 58, color: '#2b1d10', lineHeight: 1.15}}>Mil años de ingeniería perdida</div>
        <div style={{fontFamily: F.texto, fontSize: 28, color: '#5b3b1b', marginTop: 16}}>redes de ciudades conectadas, siglo V-XV</div>
      </div>
      <Salto t={t} a={40} b={60} x={90} y={900} s={36} w={1400}>1617: misiones jesuitas · nace Trinidad</Salto>
      <Marca />
    </AbsoluteFill>
  );
};

// e14 — La fiebre del caucho
export const E14: React.FC = () => {
  const t = useT();
  const gota = (t * 0.4) % 1;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Mapa t={t} cam={[[0, BENI_LON, BENI_LAT, 1.9], [20, BENI_LON, BENI_LAT - 0.5, 2.2]]}
        relleno={(n) => (n === 'El Beni' ? 'rgba(120,70,30,.3)' : 'none')} vineta={0.45} />
      <Txt x={90} y={60} s={62} f={F.titulo} c={ORO}>LA FIEBRE DEL CAUCHO</Txt>
      <svg width={300} height={420} style={{position: 'absolute', right: 110, top: 160}}>
        <path d="M100 20 L170 320 L30 320 Z" fill="#3b2a1a" opacity={0.95} />
        <path d={`M140 ${80 + gota * 220} q10 20 0 40 q-10 -20 0 -40`} fill="#1a1a1a" opacity={0.9} />
        <circle cx={140} cy={80 + gota * 240} r={9} fill="#1a1a1a" />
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
    <AbsoluteFill style={{background: '#000'}}>
      <Mapa t={t} cam={[[0, BENI_LON, BENI_LAT, 1.9], [20, BENI_LON + 0.5, BENI_LAT, 2.1]]}
        relleno={(n) => (n === 'El Beni' ? 'rgba(90,70,160,.28)' : 'none')} vineta={0.45} />
      <Txt x={960} y={60} s={62} centro f={F.titulo} c={ORO} w={1700}>UNA ECONOMÍA HECHA DE VACÍO</Txt>
      {STATS_GANADO.map(([n, d], i) => {
        const k = sube(t, 1 + i * 1.6, 0.9);
        const x = 160 + i * 560;
        return (
          <div key={n} style={{position: 'absolute', left: x, top: 420, width: 480, opacity: k, transform: `translateY(${(1 - k) * 30}px)`, textAlign: 'center', background: 'rgba(8,6,20,.5)', borderRadius: 16, padding: '26px 10px'}}>
            <div style={{fontFamily: F.titulo, fontSize: 58, color: '#fff'}}>{n}</div>
            <div style={{fontFamily: F.texto, fontSize: 30, color: '#cfd6ff', marginTop: 10}}>{d}</div>
          </div>
        );
      })}
      <Marca />
    </AbsoluteFill>
  );
};
