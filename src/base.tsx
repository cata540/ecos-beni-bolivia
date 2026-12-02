import React from 'react';
import {AbsoluteFill, interpolate, random, spring, Easing, useCurrentFrame} from 'remotion';
import {geoMercator, geoPath, GeoProjection} from 'd3-geo';
import {loadFont as anton} from '@remotion/google-fonts/Anton';
import {loadFont as inter} from '@remotion/google-fonts/Inter';
import {loadFont as fell} from '@remotion/google-fonts/IMFellEnglish';
import {loadFont as bebas} from '@remotion/google-fonts/BebasNeue';
import {loadFont as archivo} from '@remotion/google-fonts/ArchivoBlack';
import geo from './geo.json';
import timeline from './timeline.json';

export const F = {
  marca: "'Segoe UI Black', 'Segoe UI', sans-serif", titulo: anton().fontFamily, texto: inter().fontFamily,
  antigua: fell().fontFamily, cartel: bebas().fontFamily, bloque: archivo().fontFamily,
};
export const ORO = '#ffc83d', ROJO = '#ff3b3b', VERDE = '#35d67a', CIAN = '#38d9ff', NARANJA = '#ff8a1f', TINTA = '#161616', CREMA = '#f4eddc';

export const TL = timeline as unknown as {id: string; dur: number}[];
export const inicios = TL.reduce<number[]>((a, s) => [...a, a[a.length - 1] + Math.round(s.dur * 30)], [0]);

export const useT = () => { const f = useCurrentFrame(); return f / 30; };
export const cl = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
export const sube = (t: number, a: number, d = 0.6) => interpolate(t, [a, a + d], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
export const entra = (t: number, a: number, rig = 130) => spring({frame: (t - a) * 30, fps: 30, config: {damping: 14, stiffness: rig}});
export const miles = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const SOMBRA = '0 4px 18px rgba(0,0,0,.85), 0 2px 3px rgba(0,0,0,.9)';

export const Txt: React.FC<{x: number; y: number; s?: number; c?: string; f?: string; centro?: boolean; der?: boolean; w?: number; peso?: number; rot?: number; op?: number; sc?: number; sombra?: string; ls?: number; lh?: number; children: React.ReactNode}> =
  ({x, y, s = 40, c = '#fff', f = F.texto, centro, der, w, peso = 700, rot = 0, op = 1, sc = 1, sombra, ls = 0, lh = 1.15, children}) => (
    <div style={{position: 'absolute', left: x, top: y, fontSize: s, color: c, fontFamily: f, fontWeight: f === F.texto ? peso : 400, opacity: op,
      width: w, whiteSpace: w ? 'normal' : 'nowrap', textAlign: centro ? 'center' : der ? 'right' : 'left',
      transform: `${centro ? 'translateX(-50%) ' : der ? 'translateX(-100%) ' : ''}rotate(${rot}deg) scale(${sc})`, textShadow: sombra, letterSpacing: ls, lineHeight: lh}}>{children}</div>
  );

export const Salto: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; f?: string; centro?: boolean; rot?: number; sombra?: string; w?: number; children: React.ReactNode}> = ({t, a, b = 999, sombra = SOMBRA, f = F.titulo, ...p}) => {
  if (t < a || t > b + 0.4) return null;
  const k = entra(t, a);
  return <Txt {...p} f={f} sombra={sombra} sc={0.5 + 0.5 * k} op={Math.min(1, k) * (1 - sube(t, b, 0.35))}>{p.children}</Txt>;
};
export const Entre: React.FC<{t: number; a: number; b?: number; children: React.ReactNode; modo?: 'fundido' | 'sube' | 'lado' | 'zoom'}> = ({t, a, b = 999, children, modo = 'fundido'}) => {
  if (t < a || t > b + 0.45) return null;
  const k = sube(t, a, 0.45), o = sube(t, b, 0.45);
  const tr = modo === 'sube' ? `translateY(${(1 - k) * 100}%)` : modo === 'lado' ? `translateX(${(1 - k) * 100}%)` : modo === 'zoom' ? `scale(${1.35 - 0.35 * k})` : undefined;
  return <AbsoluteFill style={{opacity: (modo === 'fundido' || modo === 'zoom' ? k : 1) * (1 - o), transform: tr}}>{children}</AbsoluteFill>;
};
export const Cartel: React.FC<{t: number; a: number; b?: number; x: number; y: number; children: React.ReactNode; borde?: string; w?: number; fondo?: string; c?: string; s?: number}> = ({t, a, b = 999, x, y, children, borde = ORO, w, fondo = 'rgba(3,10,22,.9)', c = '#fff', s = 46}) => {
  if (t < a || t > b + 0.4) return null;
  const k = entra(t, a);
  return <div style={{position: 'absolute', left: x, top: y, width: w, transform: `translateX(${(1 - k) * -80}px)`, opacity: Math.min(1, k) * (1 - sube(t, b, 0.35)), background: fondo, borderLeft: `10px solid ${borde}`, padding: '18px 30px', fontFamily: F.titulo, color: c, fontSize: s, lineHeight: 1.22, boxShadow: '0 12px 30px rgba(0,0,0,.35)'}}>{children}</div>;
};
export const Particulas: React.FC<{t: number; n: number; color: string; vel: number; tam?: number; semilla?: string}> = ({t, n, color, vel, tam = 4, semilla = 'p'}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    {Array.from({length: n}, (_, i) => {
      const x = random(`${semilla}x${i}`) * 1920 + Math.sin(t + i) * 24;
      const y = (((random(`${semilla}y${i}`) * 1080 - t * vel * (0.5 + random(`${semilla}v${i}`))) % 1080) + 1080) % 1080;
      const r = 1 + random(`${semilla}r${i}`) * tam;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: r, height: r, borderRadius: r, background: color, opacity: 0.2 + random(`${semilla}o${i}`) * 0.55}} />;
    })}
  </AbsoluteFill>
);
export const Lienzo: React.FC<{fondo: string; children: React.ReactNode}> = ({fondo, children}) => <AbsoluteFill style={{background: fondo, overflow: 'hidden'}}>{children}</AbsoluteFill>;
export const Deriva: React.FC<{t: number; children: React.ReactNode; z?: number; dur?: number}> = ({t, children, z = 0.07, dur = 55}) => (
  <AbsoluteFill style={{transform: `scale(${1.015 + z * (t / dur)}) translate(${Math.sin(t * 0.27) * 12}px, ${Math.cos(t * 0.21) * 8}px)`}}>{children}</AbsoluteFill>
);
export const Marca: React.FC<{c?: string}> = ({c = '#fff'}) => (
  <Txt x={1880} y={28} s={30} f={F.marca} c={c} der ls={2} sombra={c === '#fff' ? SOMBRA : undefined}>ECOS DEL TIEMPO</Txt>
);
export const Campana: React.FC<{t: number; a: number}> = ({t, a}) => {
  if (t < a - 0.2 || t > a + 6) return null;
  const k = entra(t, a);
  const g = Math.sin((t - a) * 18) * 18 * Math.max(0, 1 - (t - a) / 3);
  return (
    <div style={{position: 'absolute', left: 960, top: 890, transform: `translateX(-50%) scale(${k})`, opacity: 1 - sube(t, a + 5.4, 0.6), display: 'flex', alignItems: 'center', gap: 22, background: '#c4161c', border: '4px solid #fff', borderRadius: 70, padding: '18px 44px', boxShadow: '0 14px 40px rgba(0,0,0,.6)'}}>
      <svg width={64} height={64} viewBox="0 0 24 24" style={{transform: `rotate(${g}deg)`, transformOrigin: '50% 0'}}><path fill="#fff" d="M12 22a2.5 2.5 0 0 0 2.5-2.5h-5A2.5 2.5 0 0 0 12 22zm7-6V11c0-3.2-2-5.8-5-6.6V3.5a2 2 0 0 0-4 0v.9C7 5.2 5 7.8 5 11v5l-2 2v1h18v-1z" /></svg>
      <div style={{fontFamily: F.titulo, fontSize: 48, color: '#fff', whiteSpace: 'nowrap'}}>SUSCRÍBETE Y ACTIVA LA CAMPANITA</div>
    </div>
  );
};

// ---------------- mapa vectorial de Bolivia/Beni (sin textura satelital) ----------------
type G = {type: string; coordinates: any};
export const GEO = geo as unknown as {dep: Record<string, G>; paises: Record<string, G>};
export const BENI = GEO.dep['El Beni'];

export type Cam = [number, number, number, number][]; // [segundo, lon, lat, escala]
const BASE_ESCALA = 1600;
const proyeccion = (lon: number, lat: number, escala: number): GeoProjection => geoMercator().center([lon, lat]).scale(escala * BASE_ESCALA).translate([960, 540]);

export const Mapa: React.FC<{t: number; cam: Cam; fondo?: string; deps?: boolean; relleno?: (n: string) => string; vineta?: number;
  svg?: (p: GeoProjection) => React.ReactNode; html?: (p: GeoProjection) => React.ReactNode}> =
  ({t, cam, fondo = '#02030a', deps = false, relleno, vineta = 0.6, svg, html}) => {
    const xs = cam.map((p) => p[0]).reduce<number[]>((a, x) => [...a, a.length ? Math.max(x, a[a.length - 1] + 0.1) : x], []);
    const v = (i: number) => (cam.length < 2 ? cam[0][i] : interpolate(t, xs, cam.map((p) => p[i] as number), {...cl, easing: Easing.inOut(Easing.sin)}));
    const lon = v(1) + Math.sin(t * 0.17) * 0.1, lat = v(2) + Math.cos(t * 0.23) * 0.07, escala = v(3) * (1 + 0.03 * Math.sin(t * 0.31));
    const p = proyeccion(lon, lat, escala);
    const g = geoPath(p);
    return (
      <AbsoluteFill style={{background: fondo, overflow: 'hidden'}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {Object.entries(GEO.paises).map(([n, geom]) => (
            <path key={n} d={g(geom as any) || ''} fill={n === 'Bolivia' ? 'rgba(10,20,40,.4)' : '#101d33'} stroke={NARANJA} strokeOpacity={0.55} strokeWidth={1.3} />
          ))}
          {deps && Object.entries(GEO.dep).map(([n, geom]) => (
            <path key={n} d={g(geom as any) || ''} fill={relleno ? relleno(n) : 'none'} stroke="rgba(255,255,255,.28)" strokeWidth={1} />
          ))}
          <path d={g(BENI as any) || ''} fill={relleno ? relleno('El Beni') : 'none'} stroke={ORO} strokeWidth={3.4} style={{filter: relleno?.('El Beni')?.includes('ffc83d') || relleno?.('El Beni')?.includes('255,200') ? 'drop-shadow(0 0 30px #ffb300)' : undefined}} />
          {svg?.(p)}
        </svg>
        {html?.(p)}
        {vineta > 0 && <AbsoluteFill style={{boxShadow: `inset 0 0 220px rgba(0,0,0,${vineta})`}} />}
      </AbsoluteFill>
    );
  };

export const Pin: React.FC<{t: number; p: GeoProjection; lon: number; lat: number; a: number; b?: number; texto: string; c?: string; s?: number; punto?: boolean; dy?: number; dx?: number}> = ({t, p, lon, lat, a, b = 999, texto, c = '#fff', s = 40, punto = true, dy = 0, dx = 0}) => {
  if (t < a || t > b + 0.4) return null;
  const xy = p([lon, lat]) || [960, 540];
  const k = entra(t, a);
  return (
    <g transform={`translate(${xy[0]} ${xy[1]})`} opacity={Math.min(1, k) * (1 - sube(t, b, 0.35))}>
      {punto && <circle r={9} fill={c} />}
      <text x={dx} y={(punto ? 34 : 0) + dy} fontFamily={F.titulo} fontSize={s} fill={c} textAnchor="middle" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,.8))'}}>{texto}</text>
    </g>
  );
};
