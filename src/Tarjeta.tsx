import { useState, type CSSProperties } from "react";
import { perfil } from "./contenido";

const colores = [
  { nombre: "Marino", fondo: "#0a2f5c", texto: "#ffffff" },
  { nombre: "Blanco", fondo: "#ffffff", texto: "#0a2f5c" },
  { nombre: "Mango", fondo: "#ffb81f", texto: "#0a2f5c" },
];

/** Tarjeta que el visitante puede rediseñar. Los controles cambian variables CSS reales. */
export function Tarjeta() {
  const [redondeo, setRedondeo] = useState(20);
  const [espacio, setEspacio] = useState(24);
  const [color, setColor] = useState(colores[0]);

  const estilo: CSSProperties = {
    borderRadius: redondeo,
    padding: espacio,
    gap: espacio,
    background: color.fondo,
    color: color.texto,
  };

  return (
    <div className="taller">
      <div className="lienzo">
        <div className="tarjeta" style={estilo}>
          <img src="/pedro.webp" alt="Retrato de Pedro Guevara" width="96" height="112" style={{ borderRadius: redondeo * 0.6 }} />
          <div>
            <p className="tarjeta-nombre">{perfil.nombre}</p>
            <p>{perfil.rol}</p>
            <p>{perfil.ubicacion}</p>
          </div>
        </div>
      </div>

      <div className="controles">
        <p className="controles-titulo">Rediseña mi tarjeta</p>
        <label>
          <span>Redondeo</span>
          <input type="range" min="0" max="40" value={redondeo} onChange={(e) => setRedondeo(Number(e.target.value))} />
        </label>
        <label>
          <span>Espacio</span>
          <input type="range" min="12" max="36" value={espacio} onChange={(e) => setEspacio(Number(e.target.value))} />
        </label>
        <fieldset>
          <legend>Color</legend>
          {colores.map((c) => (
            <label key={c.nombre} className="muestra">
              <input type="radio" name="color" checked={color === c} onChange={() => setColor(c)} />
              <span style={{ background: c.fondo }} aria-hidden />
              {c.nombre}
            </label>
          ))}
        </fieldset>
        <pre aria-label="CSS de la tarjeta">
          <code>{`.tarjeta {
  border-radius: ${redondeo}px;
  padding: ${espacio}px;
  gap: ${espacio}px;
  background: ${color.fondo};
}`}</code>
        </pre>
      </div>
    </div>
  );
}
