import React from 'react';
import {AbsoluteFill, Img, random, staticFile} from 'remotion';
import {geoOrthographic, geoMercator, geoPath} from 'd3-geo';
import {F, ORO, ROJO, VERDE, CIAN, NARANJA, Txt, sube, entra, useT, GEO, BENI} from './base';

// ---- Globo nocturno (estilo ya programado) ----
export const Globo: React.FC<{titulo?: string}> = ({titulo = 'BOLIVIA'}) => {
  const t = useT();
  const f = t * 30;
  const p = geoOrthographic().translate([1200, 560]).scale(500 + 330 * sube(f, 0, 120)).rotate([65 + 20 * (1 - sube(f, 0, 60)) - t * 1.1, 18 * sube(f, 0, 60) + Math.sin(t * 0.2) * 5]);
  const g = geoPath(p as any);
  return (
    <AbsoluteFill style={{background: '#02030a'}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d={g({type: 'Sphere'} as any) || ''} fill="#07142b" />
        {Object.entries(GEO.paises).map(([n, geom]) => <path key={n} d={g(geom as any) || ''} fill="#111d33" stroke="#2f74ff" strokeWidth={1.2} />)}
        <path d={g(BENI as any) || ''} fill={ORO} stroke="#fff2b8" strokeWidth={4} style={{filter: 'drop-shadow(0 0 28px #ffb300)'}} />
      </svg>
      <Txt x={90} y={400} s={110} f={F.titulo} c={ORO} op={sube(f, 20, 40)}>{titulo}</Txt>
      <Txt x={96} y={540} s={38} c="#9fc0ff" op={sube(f, 34, 54)}>lo que el mapa no cuenta</Txt>
    </AbsoluteFill>
  );
};

// ---- Pergamino (estilo ya programado) ----
export const Pergamino: React.FC<{titulo: string; sub?: string}> = ({titulo, sub}) => {
  const t = useT();
  const f = t * 30;
  const p = geoMercator().center([-64, -17]).scale(900).translate([1200, 560]);
  const g = geoPath(p as any);
  return (
    <AbsoluteFill style={{background: '#d9c493'}}>
      <AbsoluteFill style={{boxShadow: 'inset 0 0 260px rgba(70,40,5,.8)'}} />
      <svg width={1920} height={1080} style={{position: 'absolute', transform: `scale(${1 + f * 0.0004})`}}>
        {Object.entries(GEO.paises).map(([n, geom]) => <path key={n} d={g(geom as any) || ''} fill="#cbb380" stroke="#6b4a2a" strokeWidth={1.5} />)}
        <path d={g(BENI as any) || ''} fill="#8e6b2b" stroke="#2b1d10" strokeWidth={3} opacity={sube(f, 10, 30)} />
      </svg>
      <div style={{position: 'absolute', left: 80, top: 100, width: 640, fontFamily: F.antigua, fontSize: 70, color: '#2b1d10', lineHeight: 1.15}}>{titulo}</div>
      {sub && <Txt x={90} y={430} s={40} c="#5b3b1b" op={sube(f, 50, 66)}>{sub}</Txt>}
    </AbsoluteFill>
  );
};

// ---- Filas (estilo ya programado), adaptado a datos propios ----
export const Filas: React.FC<{titulo: string; datos: [string, number, string][]; nota?: string}> = ({titulo, datos, nota}) => {
  const t = useT();
  const f = t * 30;
  const orden = [...datos].sort((a, b) => b[1] - a[1]);
  const max = Math.max(...datos.map((d) => d[1]));
  return (
    <AbsoluteFill style={{background: '#f6f2ea'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 170, background: '#141414'}} />
      <Txt x={90} y={45} s={64} f={F.titulo} w={1740}>{titulo}</Txt>
      {orden.map(([n, v, c], i) => {
        const k = entra(f / 30, (10 + i * 10) / 30);
        return (
          <React.Fragment key={n}>
            <Txt x={90} y={260 + i * 150} s={70} f={F.titulo} c="#141414">{i + 1}</Txt>
            <Txt x={190} y={278 + i * 150} s={46} c="#141414">{n}</Txt>
            <div style={{position: 'absolute', left: 560, top: 262 + i * 150, height: 96, width: (v / max) * 1200 * k, background: c, borderRadius: 8}} />
          </React.Fragment>
        );
      })}
      {nota && <Txt x={90} y={1030} s={24} c="#777">{nota}</Txt>}
    </AbsoluteFill>
  );
};

// ---- Siluetas (estilo ya programado), tarjetas de pueblos/datos ----
export const Tarjetas: React.FC<{titulo: string; items: string[]}> = ({titulo, items}) => {
  const t = useT();
  const f = t * 30;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(135deg, #5b2a86, #1b1464 60%, #00a6a6)'}}>
      {Array.from({length: 50}, (_, i) => <div key={i} style={{position: 'absolute', left: random(`a${i}`) * 1920, top: random(`b${i}`) * 1080, width: 8, height: 8, background: '#fff', opacity: 0.18, transform: `rotate(${t * 30 + i * 20}deg)`}} />)}
      <Txt x={960} y={70} s={90} centro f={F.titulo} sombra="0 8px 0 rgba(0,0,0,.35)">{titulo}</Txt>
      {items.map((n, i) => {
        const k = entra(t, 0.4 + i * 0.35);
        const x = 260 + (i % 3) * 540, y = 340 + Math.floor(i / 3) * 330;
        return (
          <div key={n} style={{position: 'absolute', left: x, top: y, width: 460, padding: '28px 32px', background: 'rgba(0,0,0,.35)', borderRadius: 20, border: '3px solid #fff', transform: `scale(${k}) translateY(${(1 - k) * 40}px)`, opacity: k}}>
            <div style={{fontFamily: F.titulo, fontSize: 48, color: '#fff'}}>{n}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---- NUEVO: Camellones (corte de los campos elevados precolombinos) ----
export const Camellones: React.FC<{titulo?: string}> = ({titulo = 'CAMELLONES Y CANALES'}) => {
  const t = useT();
  const nivel = 360 + Math.sin(t * 0.7) * 10;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#1b2a1f, #0a120d)'}}>
      <Txt x={90} y={60} s={66} f={F.titulo} c={ORO}>{titulo}</Txt>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <rect x={0} y={700} width={1920} height={380} fill="#3a2a16" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <path d={`M${160 + i * 420} 700 h260 v-90 h-260 Z`} fill="#6b4a26" stroke="#2b1d10" strokeWidth={3} />
            <rect x={160 + i * 420 + 10} y={590} width={240} height={22} fill="#4f8a3a" opacity={sube(t * 30, 20 + i * 8, 40)} />
          </g>
        ))}
        <rect x={0} y={nivel} width={1920} height={700 - nivel + 400} fill="#2a5b86" opacity={0.75} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${420 + i * 420} 1080 V720`} stroke="#5fd0ff" strokeWidth={10} opacity={0.8} />)}
      </svg>
      <Txt x={90} y={900} s={34} c="#cfe8ff" w={1000}>tierra elevada para sembrar · canales para drenar el agua sobrante</Txt>
    </AbsoluteFill>
  );
};

// ---- NUEVO: antes/después del hallazgo lidar ----
export const AntesDespues: React.FC<{reveloA: number}> = ({reveloA}) => {
  const t = useT();
  const k = sube(t * 30, reveloA * 30, 60);
  return (
    <AbsoluteFill style={{background: '#0d1f12'}}>
      <AbsoluteFill style={{background: 'linear-gradient(#1a3d22, #0d1f12)'}} />
      {Array.from({length: 180}, (_, i) => <div key={i} style={{position: 'absolute', left: random(`t${i}`) * 1920, top: random(`u${i}`) * 1080, width: 30 + random(`w${i}`) * 50, height: 30 + random(`w${i}`) * 50, borderRadius: '50%', background: '#2f6b3a', opacity: 0.6}} />)}
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: k}}>
        <path d="M700 760 h420 v-150 h-200 v-100 h-120 v100 h-100 Z" fill="none" stroke={ORO} strokeWidth={5} />
        <path d="M740 760 L1200 500" stroke={ORO} strokeWidth={4} opacity={0.8} />
        <path d="M740 790 L1260 540" stroke={ORO} strokeWidth={4} opacity={0.8} />
        <circle cx={950} cy={630} r={14} fill={ORO} />
      </svg>
      <Txt x={960} y={60} s={60} centro f={F.titulo} op={1 - k} c="#bfe3c6">SELVA, VISTA DESDE ARRIBA</Txt>
      <Txt x={960} y={60} s={60} centro f={F.titulo} op={k} c={ORO}>LO QUE EL LÁSER REVELÓ</Txt>
    </AbsoluteFill>
  );
};

// ---- NUEVO: fauna del Beni (siluetas que entran) ----
export const Fauna: React.FC = () => {
  const t = useT();
  const bicho = (nombre: string, x: number, y: number, a: number, c: string, d: string) => {
    const k = entra(t, a);
    return (
      <g transform={`translate(${x} ${y}) scale(${k})`} opacity={k}>
        <path d={d} fill={c} />
        <text y={140} textAnchor="middle" fontFamily={F.titulo} fontSize={36} fill="#fff">{nombre}</text>
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#08263d, #031018)'}}>
      <Txt x={960} y={60} s={66} centro f={F.titulo} c={CIAN}>FAUNA DE UN LUGAR «VACÍO»</Txt>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {bicho('BUFEO', 420, 520, 0.3, '#b9c7d6', 'M-90 0 Q0 -60 90 0 Q40 30 0 20 Q-40 30 -90 0Z')}
        {bicho('JAGUAR', 960, 520, 0.9, ORO, 'M-100 20 Q-60 -40 0 -40 Q60 -40 100 20 Q60 40 0 40 Q-60 40 -100 20Z')}
        {bicho('CAPIBARA', 1500, 520, 1.5, '#9a6b3d', 'M-110 10 Q-70 -36 0 -34 Q80 -34 110 10 Q60 40 0 40 Q-60 40 -110 10Z')}
      </svg>
    </AbsoluteFill>
  );
};

// ---- NUEVO: coropleta real (como «el mapa del vacío» del canal) ----
// Habitantes por km², censo 2024 (INE Bolivia) sobre superficie oficial de cada departamento.
const DENSIDAD: [string, number, number][] = [
  ['La Paz', 3022566, 133985], ['Santa Cruz', 3122605, 370621], ['Cochabamba', 2016357, 55631],
  ['Potosí', 861292, 118218], ['Chuquisaca', 606027, 51524], ['Oruro', 571471, 53588],
  ['Tarija', 534210, 37623], ['El Beni', 488260, 213564], ['Pando', 134194, 63827],
];
const BINS: [number, string, string][] = [[10, '#8b1a1a', 'menos de 10'], [25, '#d94f3d', '10 a 25'], [50, '#f2a93b', '25 a 50'], [9e9, '#2f8f8f', 'más de 50']];
const colorDensidad = (d: number) => BINS.find(([max]) => d < max)![1];
export const Coropleta: React.FC<{titulo?: string}> = ({titulo = 'EL MAPA DEL VACÍO'}) => {
  const t = useT();
  const p = geoMercator().center([-64.7, -16.8]).scale(1700).translate([1020, 560]);
  const g = geoPath(p as any);
  const porNombre = Object.fromEntries(DENSIDAD.map(([n, pob, km2]) => [n, pob / km2]));
  return (
    <AbsoluteFill style={{background: '#f3ede0'}}>
      <Txt x={90} y={50} s={64} f={F.titulo} c="#2b1d10">{titulo}</Txt>
      <Txt x={96} y={120} s={28} c="#6b5a40">habitantes por km² · censo 2024</Txt>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {Object.entries(GEO.dep).map(([n, geom], i) => {
          const k = entra(t, 0.5 + i * 0.12);
          return <path key={n} d={g(geom as any) || ''} fill={colorDensidad(porNombre[n])} stroke="#f3ede0" strokeWidth={2.5} opacity={k} />;
        })}
        <path d={g(BENI as any) || ''} fill="none" stroke="#2b1d10" strokeWidth={4} />
      </svg>
      {(() => {
        const xy = p([-65.3, -14.5]); if (!xy) return null;
        return <Txt x={xy[0]} y={xy[1] - 10} s={26} c="#2b1d10" centro>BENI {porNombre['El Beni'].toFixed(1)}</Txt>;
      })()}
      <div style={{position: 'absolute', left: 90, top: 820, background: 'rgba(255,255,255,.85)', border: '2px solid #2b1d10', borderRadius: 10, padding: '16px 22px'}}>
        {BINS.map(([max, color, label]) => (
          <div key={label} style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 4}}>
            <div style={{width: 24, height: 24, background: color, border: '1px solid #2b1d10'}} />
            <div style={{fontFamily: F.texto, fontSize: 24, color: '#2b1d10'}}>{label}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---- NUEVO: tarjeta de foto real (dominio público) + bandera, como en «¿Qué Nota Le Pone El Mundo A España?» ----
export const TarjetaFoto: React.FC<{t: number; a: number; foto: string; nombre: string; x?: number; y?: number; w?: number; credito?: string}> = ({t, a, foto, nombre, x = 1480, y = 760, w = 380, credito}) => {
  const k = entra(t, a);
  if (t < a - 0.1) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: k, transform: `translateY(${(1 - k) * 30}px)`, borderRadius: 14, overflow: 'hidden', boxShadow: '0 14px 40px rgba(0,0,0,.6)', border: '3px solid #fff'}}>
      <Img src={staticFile(`fotos/${foto}`)} style={{width: '100%', height: w * 0.62, objectFit: 'cover', display: 'block'}} />
      <div style={{background: 'rgba(10,15,25,.92)', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10}}>
        <span style={{fontSize: 26}}>🇧🇴</span>
        <span style={{fontFamily: F.titulo, fontSize: 26, color: '#fff'}}>{nombre}</span>
      </div>
      {credito && <div style={{background: 'rgba(10,15,25,.75)', padding: '3px 10px', fontFamily: F.texto, fontSize: 14, color: '#cfd6e0'}}>{credito}</div>}
    </div>
  );
};
