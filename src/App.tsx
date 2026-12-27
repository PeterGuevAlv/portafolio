import { useEffect, useState } from "react";
import { certificados, experiencia, formacion, habilidades, otrosTrabajos, perfil, proyectos, sobreMi, tesis } from "./contenido";
import { Personaje } from "./Personaje";

const externo = { target: "_blank", rel: "noreferrer" };

const secciones = [
  { id: "inicio", texto: "Inicio" },
  { id: "sobre-mi", texto: "Sobre mí" },
  { id: "proyectos", texto: "Proyectos" },
  { id: "habilidades", texto: "Habilidades" },
  { id: "experiencia", texto: "Experiencia" },
  { id: "contacto", texto: "Contacto" },
];

const colores = [
  { id: "azul", texto: "Azul" },
  { id: "coral", texto: "Coral" },
  { id: "verde", texto: "Verde" },
];

/** Dice qué sección está viendo el visitante, para marcarla en el menú. */
function useSeccionActiva() {
  const [activa, setActiva] = useState("inicio");
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && setActiva(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    secciones.forEach((s) => observador.observe(document.getElementById(s.id)!));
    return () => observador.disconnect();
  }, []);
  return activa;
}

/** Guarda una preferencia en el navegador del visitante. Si no se puede, funciona igual sin guardarla. */
function usePreferencia(clave: string, inicial: string) {
  const [valor, setValor] = useState(() => {
    try { return localStorage.getItem(clave) ?? inicial; } catch { return inicial; }
  });
  useEffect(() => {
    document.documentElement.dataset[clave] = valor;
    try { localStorage.setItem(clave, valor); } catch { /* sin almacenamiento */ }
  }, [clave, valor]);
  return [valor, setValor] as const;
}

function CopiarCorreo() {
  const [mensaje, setMensaje] = useState("Copiar correo");
  async function copiar() {
    try {
      await navigator.clipboard.writeText(perfil.correo);
      setMensaje("Correo copiado");
    } catch {
      setMensaje("Selecciona el correo para copiarlo");
    }
    setTimeout(() => setMensaje("Copiar correo"), 2500);
  }
  return <button className="boton boton-borde" onClick={copiar} aria-live="polite">{mensaje}</button>;
}

function Enlaces() {
  return (
    <>
      <a className="boton boton-borde" href={perfil.github} {...externo}>GitHub</a>
      {perfil.linkedin && <a className="boton boton-borde" href={perfil.linkedin} {...externo}>LinkedIn</a>}
      {perfil.cv && <a className="boton boton-borde" href={perfil.cv} download>Descargar CV</a>}
    </>
  );
}

function Tecnologias({ lista }: { lista: string[] }) {
  if (lista.length === 0) return null;
  return <ul className="etiquetas" aria-label="Tecnologías">{lista.map((t) => <li key={t}>{t}</li>)}</ul>;
}

function Menu() {
  const activa = useSeccionActiva();
  const [abierto, setAbierto] = useState(false);
  const [color, setColor] = usePreferencia("color", "azul");
  const [tema, setTema] = usePreferencia("tema", "oscuro");

  return (
    <header className={`menu ${abierto ? "menu-abierto" : ""}`}>
      <div className="menu-cabecera">
        <a href="#inicio" className="menu-perfil" onClick={() => setAbierto(false)}>
          <img src="/pedro.webp" alt="" width="52" height="52" />
          <span>{perfil.nombre} {perfil.apellido}</span>
        </a>
        <button className="menu-boton" aria-expanded={abierto} aria-controls="menu-contenido" onClick={() => setAbierto(!abierto)}>
          {abierto ? "Cerrar" : "Menú"}
        </button>
      </div>

      <div className="menu-contenido" id="menu-contenido">
        <nav aria-label="Secciones">
          {secciones.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={activa === s.id ? "true" : undefined} onClick={() => setAbierto(false)}>{s.texto}</a>
          ))}
        </nav>

        <div className="ajustes">
          <p id="ajustes-titulo">Rediseña este sitio</p>
          <div className="muestras" role="group" aria-labelledby="ajustes-titulo">
            {colores.map((c) => (
              <button key={c.id} className={`muestra muestra-${c.id}`} aria-label={`Color ${c.texto.toLowerCase()}`} aria-pressed={color === c.id} onClick={() => setColor(c.id)} />
            ))}
          </div>
          <button className="tema" onClick={() => setTema(tema === "oscuro" ? "claro" : "oscuro")}>
            {tema === "oscuro" ? "Usar fondo claro" : "Usar fondo oscuro"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <div className="pagina">
      <Menu />
      <main>
        <section className="inicio" id="inicio">
          <div className="inicio-bloque"><Personaje pose="saluda" /></div>
          <div className="inicio-texto">
            <h1><span className="saludo">Hola, soy</span> {perfil.nombre}<br />{perfil.apellido}</h1>
            <p className="rol">{perfil.rol}</p>
            <p>{perfil.presentacion}</p>
            <div className="acciones">
              <a className="boton" href="#proyectos">Ver proyectos</a>
              <Enlaces />
            </div>
          </div>
        </section>

        <section className="seccion sobre" id="sobre-mi">
          <div>
            <h2>Sobre mí</h2>
            <p className="destacado">{sobreMi.texto}</p>
            <dl className="datos">{sobreMi.datos.map((d) => <div key={d.dato}><dt>{d.dato}</dt><dd>{d.valor}</dd></div>)}</dl>
          </div>
          <div>
            <div className="escena"><Personaje pose="piensa" /></div>
            <div className="preguntas">
              {sobreMi.preguntas.map((p, i) => (
                <details key={p.pregunta} name="sobre-mi" open={i === 0}>
                  <summary>{p.pregunta}</summary>
                  <p>{p.respuesta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="seccion panel" id="proyectos">
          <h2>Proyectos</h2>
          {proyectos.map((p) => (
            <article className="proyecto" key={p.nombre}>
              <img src={p.imagen} alt={p.descripcionImagen} width="1004" height="753" loading="lazy" />
              <div>
                <h3>{p.nombre}</h3>
                <p className="suave">{p.contexto}</p>
                <p className="resumen">{p.resumen}</p>
                <ul className="lista">{p.miTrabajo.map((t) => <li key={t}>{t}</li>)}</ul>
                <Tecnologias lista={p.tecnologias} />
                <div className="acciones">
                  <a className="boton" href={p.demo} {...externo}>Abrir {p.nombre}</a>
                  {p.codigo && <a className="boton boton-borde" href={p.codigo} {...externo}>Ver código</a>}
                </div>
                {p.nota && <p className="suave nota">{p.nota}</p>}
              </div>
            </article>
          ))}

          <article className="tesis">
            <div>
              <h3>{tesis.titulo}</h3>
              <p>{tesis.descripcion}</p>
              <Tecnologias lista={tesis.tecnologias} />
            </div>
            <table>
              <caption>Resultados de la tesis</caption>
              <thead><tr><th scope="col">Medida</th><th scope="col">Antes</th><th scope="col">Con el sistema</th></tr></thead>
              <tbody>
                {tesis.resultados.map((r) => <tr key={r.medida}><th scope="row">{r.medida}</th><td>{r.antes}</td><td>{r.despues}</td></tr>)}
              </tbody>
            </table>
          </article>
        </section>

        <section className="seccion" id="habilidades">
          <div className="con-personaje">
            <h2>Habilidades</h2>
            <div className="escena"><Personaje pose="disena" /></div>
          </div>
          <dl className="habilidades">
            {habilidades.map((h) => <div key={h.grupo}><dt>{h.grupo}</dt><dd><Tecnologias lista={h.lista} /></dd></div>)}
          </dl>
        </section>

        <section className="seccion panel" id="experiencia">
          <div className="con-personaje">
            <h2>Experiencia y formación</h2>
            <div className="escena"><Personaje pose="repara" /></div>
          </div>
          <ol className="puestos">
            {experiencia.map((e) => (
              <li key={e.puesto}>
                <p className="suave">{e.fechas}</p>
                <div><h3>{e.puesto}</h3><p className="lugar">{e.lugar}</p><p>{e.detalle}</p></div>
              </li>
            ))}
            <li>
              <p className="suave">{formacion.fechas}</p>
              <div><h3>{formacion.carrera}</h3><p className="lugar">{formacion.universidad}</p><p>{formacion.estado}</p></div>
            </li>
          </ol>
          <p className="otros">{otrosTrabajos}</p>
          <h3 className="certificados-titulo">Certificados de Cisco Networking Academy</h3>
          <ul className="certificados">{certificados.map((c) => <li key={c.nombre}><span>{c.nombre}</span><span className="suave">{c.anio}</span></li>)}</ul>
        </section>

        <section className="contacto" id="contacto">
          <div>
            <h2>Hablemos</h2>
            <p>{perfil.busco}</p>
            <a className="correo" href={`mailto:${perfil.correo}`}>{perfil.correo}</a>
            <div className="acciones"><CopiarCorreo /><Enlaces /></div>
            <p className="firma">{perfil.nombreCompleto}</p>
          </div>
          <Personaje pose="escribe" />
        </section>
      </main>
    </div>
  );
}
