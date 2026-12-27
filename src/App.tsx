import { useState } from "react";
import { certificados, experiencia, formacion, habilidades, otrosTrabajos, perfil, proyectos, tesis } from "./contenido";
import { Tarjeta } from "./Tarjeta";

const externo = { target: "_blank", rel: "noreferrer" };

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

export default function App() {
  return (
    <>
      <div className="portada" id="inicio">
        <header className="ancho barra">
          <a href="#inicio" className="marca">{perfil.nombre}</a>
          <nav aria-label="Principal">
            <a href="#proyectos">Proyectos</a>
            <a href="#experiencia">Experiencia</a>
            <a href="#contacto">Contacto</a>
          </nav>
        </header>

        <section className="ancho portada-contenido">
          <div>
            <h1>{perfil.nombre}</h1>
            <p className="rol">{perfil.rol}</p>
            <p className="presentacion">{perfil.presentacion}</p>
            <div className="acciones">
              <a className="boton" href="#proyectos">Ver proyectos</a>
              <a className="boton boton-borde" href="#contacto">Contactarme</a>
            </div>
          </div>
          <Tarjeta />
        </section>
      </div>

      <main>
        <section className="ancho seccion" id="proyectos">
          <h2>Proyectos</h2>
          {proyectos.map((p) => (
            <article className="proyecto" key={p.nombre}>
              <div className="captura">
                <img src={p.imagen} alt={p.descripcionImagen} width="1004" height="753" loading="lazy" />
              </div>
              <div>
                <h3>{p.nombre}</h3>
                <p className="contexto">{p.contexto}</p>
                <p className="resumen">{p.resumen}</p>
                <ul>{p.miTrabajo.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className="acciones">
                  <a className="boton" href={p.demo} {...externo}>Abrir {p.nombre}</a>
                  {p.codigo && <a className="boton boton-borde" href={p.codigo} {...externo}>Ver código</a>}
                </div>
                {p.nota && <p className="nota">{p.nota}</p>}
              </div>
            </article>
          ))}
        </section>

        <section className="franja">
          <div className="ancho tesis">
            <div>
              <h2>{tesis.titulo}</h2>
              <p>{tesis.descripcion}</p>
            </div>
            <table>
              <caption>Resultados de la tesis</caption>
              <thead><tr><th scope="col">Medida</th><th scope="col">Antes</th><th scope="col">Con el sistema</th></tr></thead>
              <tbody>
                {tesis.resultados.map((r) => (
                  <tr key={r.medida}><th scope="row">{r.medida}</th><td>{r.antes}</td><td>{r.despues}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="ancho seccion" id="experiencia">
          <h2>Experiencia</h2>
          <ol className="puestos">
            {experiencia.map((e) => (
              <li key={e.puesto}>
                <p className="fechas">{e.fechas}</p>
                <div>
                  <h3>{e.puesto}</h3>
                  <p className="contexto">{e.lugar}</p>
                  <p>{e.detalle}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="otros">{otrosTrabajos}</p>
        </section>

        <section className="ancho seccion dos">
          <div>
            <h2>Habilidades</h2>
            <dl>{habilidades.map((h) => <div key={h.grupo}><dt>{h.grupo}</dt><dd>{h.lista}</dd></div>)}</dl>
          </div>
          <div>
            <h2>Formación</h2>
            <h3>{formacion.carrera}</h3>
            <p>{formacion.universidad}, {formacion.fechas}</p>
            <p>{formacion.estado}</p>
            <h3 className="sub">Certificados de Cisco Networking Academy</h3>
            <ul className="certificados">{certificados.map((c) => <li key={c.nombre}><span>{c.nombre}</span><span>{c.anio}</span></li>)}</ul>
          </div>
        </section>
      </main>

      <footer className="contacto" id="contacto">
        <div className="ancho">
          <h2>Hablemos</h2>
          <p className="busco">{perfil.busco}</p>
          <a className="correo" href={`mailto:${perfil.correo}`}>{perfil.correo}</a>
          <div className="acciones">
            <CopiarCorreo />
            <a className="boton boton-borde" href={perfil.github} {...externo}>GitHub</a>
            {perfil.linkedin && <a className="boton boton-borde" href={perfil.linkedin} {...externo}>LinkedIn</a>}
            {perfil.cv && <a className="boton boton-borde" href={perfil.cv} download>Descargar CV</a>}
          </div>
          <p className="firma">{perfil.nombreCompleto}, {perfil.ubicacion}</p>
        </div>
      </footer>
    </>
  );
}
