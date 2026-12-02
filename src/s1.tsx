import React from 'react';
import {AbsoluteFill} from 'remotion';
import {F, ORO, ROJO, VERDE, CIAN, NARANJA, Txt, Salto, Entre, Cartel, Campana, Marca, Particulas, Mapa, useT, sube} from './base';
import {Globo, Filas, Tarjetas} from './comunes';

const BENI_LON = -65.3, BENI_LAT = -14.5;

// e01 — Cabe un país entero
export const E01: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Mapa t={t} cam={[[0, -63, -16, 1.1], [8, BENI_LON, BENI_LAT, 1.5], [20, BENI_LON, BENI_LAT, 2.2], [30, BENI_LON, BENI_LAT, 2.6]]}
        relleno={(n) => (n === 'El Beni' ? 'rgba(255,200,61,.85)' : 'none')} />
      <Entre t={t} a={0} b={30}><AbsoluteFill style={{background: 'rgba(2,4,10,.35)'}} /></Entre>
      <Salto t={t} a={0.2} b={7.8} x={80} y={90} s={78} w={1500}>CABE URUGUAY ENTERO</Salto>
      <Salto t={t} a={8} b={19.8} x={80} y={90} s={70} c={ORO} w={1400}>213.564 KM²</Salto>
      <Salto t={t} a={9} b={19.8} x={86} y={220} s={38}>el segundo departamento más grande de Bolivia</Salto>
      <Salto t={t} a={20} b={35} x={80} y={850} s={110} c={ORO}>MENOS DE 2 POR KM²</Salto>
      <Salto t={t} a={30} b={43} x={80} y={960} s={40} w={1400}>restos de ciudades y canales de hace mil años, bajo el agua</Salto>
      <Marca />
    </AbsoluteFill>
  );
};

// e02 — La pregunta que no cuadra
export const E02: React.FC = () => {
  const t = useT();
  const sol = sube(t, 12, 2);
  const tacha = sube(t, 20, 1.4);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#3a1a0a, #140804)'}}>
      <Particulas t={t} n={60} color="#ffb347" vel={3} tam={3} semilla="calor" />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <circle cx={1500} cy={300} r={160} fill="#ffb347" opacity={0.25 + 0.1 * Math.sin(t * 2)} />
        <circle cx={1500} cy={300} r={100 * sol} fill="#ffdd99" opacity={0.6} />
        <line x1={1420} y1={640} x2={1680} y2={300} stroke={ROJO} strokeWidth={14} opacity={tacha} />
      </svg>
      <Cartel t={t} a={0.3} b={11} x={80} y={820} w={1500} s={56}>¿Por qué casi nadie vive en el Beni de Bolivia?</Cartel>
      <Salto t={t} a={12} b={29} x={80} y={90} s={62} w={1500}>LA RESPUESTA FÁCIL: EL CALOR</Salto>
      <Salto t={t} a={18} b={29} x={80} y={220} s={46} c={ROJO} w={1300}>no aguanta</Salto>
      <Salto t={t} a={30} b={44} x={80} y={850} s={48} w={1500}>bajo el barro hay calzadas y canales de hace mil años</Salto>
      <Marca />
    </AbsoluteFill>
  );
};

// e03 — Dos Bolivias (split screen)
export const E03: React.FC = () => {
  const t = useT();
  const k = sube(t, 0.4, 1.2);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{width: `${50 * k}%`, overflow: 'hidden', background: 'linear-gradient(#2b2440, #534a78)'}}>
        <Particulas t={t} n={40} color="#cfd6ff" vel={2} tam={2} semilla="nieve" />
        <Txt x={70} y={70} s={54} f={F.titulo} c="#e9e6ff">ALTIPLANO Y VALLES</Txt>
        <Txt x={70} y={160} s={34} c="#cfd6ff" w={700}>fríos, por encima de 3.800 m · ciudades de más de un millón</Txt>
      </AbsoluteFill>
      <AbsoluteFill style={{left: `${50 * k}%`, width: `${50 * k}%`, overflow: 'hidden', background: 'linear-gradient(#123018, #1e5027)'}}>
        <Txt x={70} y={70} s={54} f={F.titulo} c={ORO}>LOS LLANOS</Txt>
        <Txt x={70} y={160} s={34} c="#dfffe0" w={700}>más de la mitad del país · el Beni, casi vacío</Txt>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: `${50 * k}%`, top: 0, width: 6, height: 1080, background: '#fff', transform: 'translateX(-3px)'}} />
      <Salto t={t} a={36} b={50} x={960} y={950} centro s={50} w={1400}>el mismo país, casi como dos países distintos</Salto>
      <Marca />
    </AbsoluteFill>
  );
};

// e04 — Dónde vive la gente que sí vive aquí
export const E04: React.FC = () => {
  const t = useT();
  const pueblos: [string, number, number, number][] = [['TRINIDAD', -64.9, -14.83, 2], ['RIBERALTA', -66.1, -11.0, 10], ['GUAYARAMERÍN', -65.35, -10.8, 16], ['SAN BORJA', -66.75, -14.82, 22], ['SANTA ANA', -65.43, -13.75, 28]];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Mapa t={t} cam={[[0, BENI_LON, BENI_LAT, 2.2], [36, BENI_LON, BENI_LAT, 2.4]]}
        relleno={(n) => (n === 'El Beni' ? 'rgba(255,200,61,.3)' : 'none')}
        html={(v) => <>
          {pueblos.map(([n, lon, lat, a]) => {
            const xy = v.pt(lon, lat);
            const k = sube(t, a, 0.6);
            return <div key={n} style={{position: 'absolute', left: xy[0], top: xy[1], opacity: k, transform: 'translate(-50%,-50%)'}}>
              <div style={{width: 16, height: 16, borderRadius: 8, background: ORO, boxShadow: '0 0 0 10px rgba(255,200,61,.25)'}} />
              <div style={{fontFamily: F.titulo, fontSize: 28, color: '#fff', whiteSpace: 'nowrap', marginTop: 6, textShadow: '0 2px 6px rgba(0,0,0,.9)'}}>{n}</div>
            </div>;
          })}
        </>} />
      <Salto t={t} a={0.3} b={9} x={80} y={90} s={62} w={1500}>UN ARCHIPIÉLAGO DE PUEBLOS</Salto>
      <Salto t={t} a={40} b={60} x={80} y={900} s={40} w={1400}>varios solo se alcanzan en avioneta en temporada de lluvias</Salto>
      <Marca />
    </AbsoluteFill>
  );
};

// e05 — Seis meses bajo el agua
export const E05: React.FC = () => {
  const t = useT();
  const inund = sube(t, 20, 14);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Mapa t={t} cam={[[0, BENI_LON, BENI_LAT, 2.3], [20, BENI_LON, BENI_LAT, 2.0], [50, BENI_LON, BENI_LAT, 2.1]]}
        relleno={(n) => (n === 'El Beni' ? `rgba(47,128,237,${0.15 + inund * 0.55})` : 'none')} />
      <Salto t={t} a={0.3} b={11} x={80} y={90} s={60} w={1500}>NOVIEMBRE A MARZO: LA LLUVIA MANDA</Salto>
      <Salto t={t} a={20} b={44} x={80} y={850} s={78} c={CIAN} w={1500}>100.000–150.000 KM² INUNDADOS</Salto>
      <Salto t={t} a={44} b={56} x={80} y={960} s={40} w={1400}>un espejo de agua, visible desde un satélite</Salto>
      <Campana t={t} a={45} />
      <Marca />
    </AbsoluteFill>
  );
};

// e06 — Una llanura sin desnivel (perfil)
export const E06: React.FC = () => {
  const t = useT();
  const k = sube(t, 4, 3);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#0b1020, #05070f)'}}>
      <Txt x={90} y={60} s={62} f={F.titulo} c={ORO}>CASI SIN DESNIVEL</Txt>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d="M100 700 L500 300 L900 250 L1300 230 L1820 220" fill="none" stroke="#5a7" strokeWidth={6} strokeDasharray="1600" strokeDashoffset={1600 - 1600 * sube(t, 0.5, 2)} />
        <text x={110} y={740} fill="#9fb" fontFamily={F.texto} fontSize={28}>costa de montaña</text>
        <path d={`M100 950 L1820 ${950 - 40 * k}`} fill="none" stroke={ORO} strokeWidth={8} />
        <text x={110} y={1000} fill={ORO} fontFamily={F.texto} fontSize={28}>el Beni: centímetros por kilómetro</text>
      </svg>
      <Salto t={t} a={18} b={38} x={960} y={400} centro s={58} w={1400}>el agua, cuando cae, simplemente se queda</Salto>
      <Marca />
    </AbsoluteFill>
  );
};

// e07 — El suelo que no deja pasar el agua
export const E07: React.FC = () => {
  const t = useT();
  const gota = sube(t, 2, 1) % 1;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#1a2e1a, #0a1a0a)'}}>
      <Txt x={90} y={60} s={60} f={F.titulo} c="#bfe3c6" w={1500}>UN SUELO QUE NO DRENA</Txt>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <rect x={0} y={560} width={1920} height={60} fill="#4a7a3a" />
        <rect x={0} y={620} width={1920} height={120} fill="#5c4322" />
        <rect x={0} y={740} width={1920} height={340} fill="#2b2014" />
        <circle cx={960} cy={420 + 300 * ((t % 4) / 4)} r={16} fill="#3ca6ff" opacity={1 - ((t % 4) / 4)} />
      </svg>
      <Txt x={90} y={900} s={36} w={1500} c="#dfe">suelo de sabana, pobre, con una capa impermeable debajo</Txt>
      <Marca />
    </AbsoluteFill>
  );
};

// e08 — Vivir donde el río es la carretera
const RIO_D = 'M120 940 C 420 820, 500 650, 760 600 S 1180 520, 1300 360 S 1600 180, 1860 120';
const RIO_PTS: [number, number][] = [[120, 940], [420, 800], [760, 600], [1040, 540], [1300, 360], [1580, 220], [1860, 120]];
const enRio = (p: number): [number, number] => {
  const n = RIO_PTS.length - 1, f = p * n, i = Math.max(0, Math.min(n - 1, Math.floor(f))), k = f - i;
  const [x1, y1] = RIO_PTS[i], [x2, y2] = RIO_PTS[i + 1];
  return [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k];
};
export const E08: React.FC = () => {
  const t = useT();
  const [bx, by] = enRio((t % 16) / 16);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#0a2230,#051018)'}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d={RIO_D} fill="none" stroke="#2f80c7" strokeWidth={46} opacity={0.55} />
        <path d={RIO_D} fill="none" stroke="#5fd0ff" strokeWidth={6} strokeDasharray="4 22" opacity={0.7} />
        <circle cx={760} cy={600} r={14} fill={ORO} /><text x={790} y={595} fontFamily={F.titulo} fontSize={30} fill="#fff">TRINIDAD</text>
        <circle cx={1300} cy={360} r={10} fill="#fff" /><text x={1326} y={356} fontFamily={F.titulo} fontSize={24} fill="#cfe">SAN BORJA</text>
        <circle cx={1860} cy={120} r={10} fill="#fff" /><text x={1740} y={90} fontFamily={F.titulo} fontSize={24} fill="#cfe">SANTA ANA</text>
        <path d={`M${bx - 22} ${by} L${bx + 22} ${by} L${bx + 14} ${by + 14} L${bx - 14} ${by + 14} Z`} fill={ORO} stroke="#fff" strokeWidth={2} />
      </svg>
      <Salto t={t} a={0.3} b={13} x={80} y={90} s={58} w={1500}>EL RÍO ES LA CARRETERA</Salto>
      <Salto t={t} a={22} b={36} x={80} y={850} s={44} w={1500}>Trinidad: rodeada por el Ibare, el Beni y el Mamoré</Salto>
      <Marca />
    </AbsoluteFill>
  );
};
