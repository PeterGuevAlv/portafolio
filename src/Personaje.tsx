import { useEffect, useRef, type JSX } from "react";

export type Pose = "saluda" | "piensa" | "disena" | "repara" | "escribe";

const piel = "#dda478";
const pielSombra = "#c4865b";
const pelo = "#1b1930";
const polera = "#ffc93c";
const poleraSombra = "#eba91b";

/** Puño cerrado que sostiene un objeto. */
function Puno() {
  return (
    <g>
      <rect x="-27" y="-24" width="54" height="50" rx="20" fill={piel} />
      <path d="M-14 -4H24M-14 9H23" stroke={pielSombra} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

/** Lo que tiene en la mano según la sección. El origen (0,0) es la mano. */
function Mano({ pose }: { pose: Pose }) {
  if (pose === "saluda") {
    return (
      <g stroke={piel} strokeLinecap="round" fill="none">
        <path d="M-17 -18L-25 -57M-4 -22L-6 -68M10 -20L14 -64M22 -13L32 -49" strokeWidth="14" />
        <path d="M-18 6L-42 -14" strokeWidth="15" />
        <rect x="-24" y="-28" width="49" height="54" rx="20" fill={piel} stroke="none" />
      </g>
    );
  }
  if (pose === "piensa") {
    return (
      <g>
        <path d="M-10 -14V-58" stroke={piel} strokeWidth="16" strokeLinecap="round" />
        <Puno />
        <g transform="translate(-10 -128)">
          <path d="M0 -36a32 32 0 0 1 17 59c-4 3-5 6-5 10h-24c0-4-1-7-5-10a32 32 0 0 1 17-59z" fill="#fff3c4" />
          <path d="M-11 39H11M-8 47H8" stroke="#b9b6e3" strokeWidth="6" strokeLinecap="round" />
          <path d="M-8 6L-3 -4L3 4L8 -6" stroke={poleraSombra} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    );
  }
  if (pose === "disena") {
    return (
      <g>
        <g transform="rotate(14)">
          <rect x="-12" y="-122" width="24" height="168" fill="#ff6b57" />
          <rect x="-4" y="-122" width="8" height="168" fill="#e14b38" />
          <path d="M-12 -122L0 -156L12 -122z" fill="#f6dcc0" />
          <path d="M-4.500 -143.500L0 -156L4.500 -143.500z" fill={pelo} />
          <rect x="-12" y="46" width="24" height="10" fill="#c9c7ea" />
        </g>
        <Puno />
      </g>
    );
  }
  if (pose === "repara") {
    return (
      <g>
        <g transform="rotate(10)">
          <rect x="-5" y="-138" width="10" height="100" fill="#c9c7ea" />
          <path d="M-8 -138H8L5 -152H-5z" fill="#a9a6d6" />
          <rect x="-14" y="-52" width="28" height="100" rx="12" fill="#ff6b57" />
        </g>
        <Puno />
      </g>
    );
  }
  return (
    <g>
      <g transform="translate(0 -44) rotate(-8)">
        <rect x="-62" y="-42" width="124" height="84" rx="8" fill="#fff" />
        <path d="M-58 -36L0 10L58 -36" fill="none" stroke="#b9b6e3" strokeWidth="6" strokeLinejoin="round" />
        <circle cy="8" r="13" fill="#ff6b57" />
      </g>
      <Puno />
    </g>
  );
}

const bocas: Record<Pose, JSX.Element> = {
  saluda: <path d="M168 246Q200 252 232 246Q226 280 200 280Q174 280 168 246z" fill="#7b2b2b" stroke="#7b2b2b" strokeWidth="4" strokeLinejoin="round" />,
  piensa: <path d="M184 260Q202 252 220 257" fill="none" stroke="#7b2b2b" strokeWidth="7" strokeLinecap="round" />,
  disena: <path d="M174 252Q200 274 226 252" fill="none" stroke="#7b2b2b" strokeWidth="7" strokeLinecap="round" />,
  repara: <path d="M176 256Q204 266 226 248" fill="none" stroke="#7b2b2b" strokeWidth="7" strokeLinecap="round" />,
  escribe: <path d="M168 248Q200 254 232 248Q226 276 200 276Q174 276 168 248z" fill="#7b2b2b" stroke="#7b2b2b" strokeWidth="4" strokeLinejoin="round" />,
};

/** Retrato dibujado con SVG. Los ojos siguen al puntero. */
export function Personaje({ pose, className = "" }: { pose: Pose; className?: string }) {
  const dibujo = useRef<SVGSVGElement>(null);

  useEffect(() => {
    function mirar(e: PointerEvent) {
      const svg = dibujo.current;
      if (!svg) return;
      const caja = svg.getBoundingClientRect();
      if (caja.bottom < 0 || caja.top > innerHeight) return;
      const dx = e.clientX - (caja.left + caja.width * 0.45);
      const dy = e.clientY - (caja.top + caja.height * 0.45);
      const distancia = Math.hypot(dx, dy) || 1;
      const fuerza = Math.min(6, distancia / 25);
      svg.style.setProperty("--ojo-x", `${(dx / distancia) * fuerza}px`);
      svg.style.setProperty("--ojo-y", `${(dy / distancia) * fuerza}px`);
    }
    window.addEventListener("pointermove", mirar);
    return () => window.removeEventListener("pointermove", mirar);
  }, []);

  const cejaDerecha = pose === "piensa" ? "M224 160Q245 146 266 158" : "M224 168Q245 157 266 168";

  return (
    <svg ref={dibujo} viewBox="0 0 440 470" className={`personaje ${className}`} aria-hidden="true">
      {/* cuerpo */}
      <path d="M34 470C36 382 92 346 158 334H242C308 346 364 382 366 470z" fill={polera} />
      <path d="M142 338C146 392 254 392 258 338L240 322H160z" fill={poleraSombra} />
      <path d="M164 272H236V336C236 372 164 372 164 336z" fill={pielSombra} />
      <path d="M170 376V418M230 376V418" stroke="#fff" strokeWidth="6" strokeLinecap="round" />

      {/* cabeza */}
      <ellipse cx="110" cy="212" rx="17" ry="24" fill={pielSombra} />
      <ellipse cx="290" cy="212" rx="17" ry="24" fill={pielSombra} />
      <path d="M112 160C112 100 288 100 288 160V222C288 282 244 316 200 316S112 282 112 222z" fill={piel} />
      <path d="M106 200C92 128 104 74 160 58C200 34 278 46 296 96C308 128 302 168 294 200L284 200C284 172 278 154 262 138C222 146 176 142 146 126C126 146 118 170 116 200z" fill={pelo} />

      {/* cara */}
      <path d="M134 168Q155 157 176 168" fill="none" stroke={pelo} strokeWidth="10" strokeLinecap="round" />
      <path d={cejaDerecha} fill="none" stroke={pelo} strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="156" cy="200" rx="19" ry="17" fill="#fff" />
      <ellipse cx="244" cy="200" rx="19" ry="17" fill="#fff" />
      <g className="pupilas" fill={pelo}>
        <circle cx="156" cy="200" r="10" />
        <circle cx="244" cy="200" r="10" />
      </g>
      <path d="M200 204Q212 226 197 230" fill="none" stroke={pielSombra} strokeWidth="6" strokeLinecap="round" />
      {bocas[pose]}

      {/* brazo */}
      <g className={pose === "saluda" ? "brazo brazo-saluda" : "brazo"}>
        <path d="M338 452C372 420 376 372 368 318" fill="none" stroke={poleraSombra} strokeWidth="60" strokeLinecap="round" />
        <g transform="translate(366 268)"><Mano pose={pose} /></g>
      </g>
    </svg>
  );
}
