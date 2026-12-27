/*
 * TODO EL TEXTO DEL PORTAFOLIO ESTÁ AQUÍ.
 * Para actualizarlo, cambia lo que va entre comillas y guarda.
 * Para agregar un elemento a una lista, copia uno existente (de { a },) y edítalo.
 */

export const perfil = {
  nombre: "Pedro",
  apellido: "Guevara",
  nombreCompleto: "Pedro Juan Luis Guevara Alvarado",
  rol: "Desarrollador frontend junior y diseñador UI/UX",
  presentacion: "Diseño interfaces claras y las programo. También sé abrir una computadora y dejarla funcionando.",
  busco: "Busco un puesto de desarrollador frontend junior o de diseño UI/UX.",
  correo: "guevaraalvaradopedro.guev@gmail.com",
  github: "https://github.com/PeterGuevAlv",
  linkedin: "", // pega aquí tu enlace y el botón aparecerá solo
  cv: "", // cuando tengas un CV sin dirección, ponlo en public/ y escribe "/cv.pdf"
};

export const sobreMi = {
  texto:
    "Soy egresado de Ingeniería de Sistemas y cofundador de H&Devs, una empresa de equipos, soporte técnico y software. Me gusta ordenar lo complicado hasta que cualquiera pueda usarlo.",
  datos: [
    { dato: "Vivo en", valor: "Trujillo, Perú" },
    { dato: "Estudié", valor: "Ingeniería de Sistemas, Universidad César Vallejo" },
    { dato: "Hablo", valor: "Español nativo, inglés intermedio (B1) y portugués básico" },
    { dato: "Ahora", valor: "Codirijo H&Devs y desarrollo XpressMS" },
  ],
  // Preguntas que se despliegan
  preguntas: [
    {
      pregunta: "¿Cómo trabajo?",
      respuesta:
        "Con orden: separo responsabilidades, mantengo el código limpio, valido lo que escribe el usuario y documento lo que hago. En equipo soy responsable y amable.",
    },
    {
      pregunta: "¿Qué me hace diferente?",
      respuesta:
        "Conozco la tecnología desde varios lados. He reparado equipos, he asesorado a clientes en sus compras y diseño las pantallas que usan. Eso me ayuda a pensar en la persona antes que en la herramienta.",
    },
    {
      pregunta: "¿Qué estoy aprendiendo?",
      respuesta: "Sigo practicando Python y Rust, y mejoro mi inglés escrito.",
    },
    {
      pregunta: "¿Qué me gusta fuera del código?",
      respuesta:
        "El vóley, la natación y el básquet. También tengo en mente una historia de fantasía sobre personas que obtienen poderes elementales de unas piedras.",
    },
  ],
};

export const proyectos = [
  {
    nombre: "XpressMS",
    resumen: "Plataforma web con un asistente virtual para comprar, agendar citas y consultar reparaciones.",
    contexto: "H&Devs, 2026",
    miTrabajo: [
      "Diseñé y desarrollé la interfaz, con la conversación como punto de partida.",
      "Implementé un catálogo con carrito y estado de stock.",
      "La adapté a celular y computadora.",
    ],
    tecnologias: ["Rust", "JavaScript", "HTML", "CSS", "PostgreSQL", "Docker"],
    imagen: "/xpressms.webp",
    descripcionImagen: "Catálogo de XpressMS con productos, precios en soles y estado de stock",
    demo: "https://xpressms-0ui0.onrender.com",
    codigo: "https://github.com/HDevsCompany/XpressMS",
    nota: "La primera carga puede tardar unos segundos.",
  },
  {
    nombre: "MKT Cook Academy",
    resumen: "Interfaz de una plataforma de venta de cursos de marketing culinario para una empresa de México.",
    contexto: "Práctica preprofesional, 2026",
    miTrabajo: [
      "Diseñé el inicio, el catálogo con filtros y el registro.",
      "Trabajé en coordinación con el responsable del backend y la dirección de la empresa.",
      "Publiqué esta demo del frontend, que funciona sin backend.",
    ],
    tecnologias: ["React", "TypeScript", "Tailwind CSS", "Figma"],
    imagen: "/mktcook.webp",
    descripcionImagen: "Portada de MKT Cook Academy con el título Domina el arte de las marcas que dominan el mercado",
    demo: "https://mktcook-academy.onrender.com",
    codigo: "https://github.com/HDevsCompany/mktcook-academy",
    nota: "Demo con datos de ejemplo.",
  },
];

export const tesis = {
  titulo: "Un sistema multiagente para comprar solo lo necesario",
  descripcion:
    "Para mi tesis desarrollé un sistema que ayuda a gestionar los inventarios de una empresa comercial tecnológica de Trujillo.",
  tecnologias: ["React", "TypeScript", "Rust", "PostgreSQL"],
  resultados: [
    { medida: "Compras innecesarias", antes: "23.46%", despues: "7.27%" },
    { medida: "Tiempo de cotización", antes: "20 min", despues: "9 min" },
    { medida: "Tiempo de recepción", antes: "20 min", despues: "6 min" },
  ],
};

export const experiencia = [
  {
    fechas: "Feb. 2026 a la actualidad",
    puesto: "Cofundador y desarrollador frontend",
    lugar: "H&Devs",
    detalle: "Diseño y desarrollo XpressMS, la plataforma web de la empresa.",
  },
  {
    fechas: "Abr. a jul. 2026",
    puesto: "Practicante de desarrollo frontend",
    lugar: "MKT Culinario en su Punto SC, México",
    detalle: "Diseñé las interfaces de una plataforma de venta de cursos.",
  },
  {
    fechas: "Jun. 2023 a ene. 2024",
    puesto: "Socio, técnico y vendedor",
    lugar: "Company Computer",
    detalle: "Reparé y di mantenimiento a equipos, y asesoré a clientes en la compra de computadoras y componentes.",
  },
];

export const otrosTrabajos = "También he trabajado en atención al cliente y logística en Mass, Makro y El Mirador.";

export const habilidades = [
  { grupo: "Diseño", lista: ["Figma", "Prototipado", "Diseño responsivo", "CorelDRAW", "Photoshop", "Filmora"] },
  { grupo: "Frontend", lista: ["HTML", "CSS", "JavaScript", "TypeScript", "React"] },
  { grupo: "Otros lenguajes", lista: ["Python", "Rust", "PHP con Laravel", "Java"] },
  { grupo: "Apps móviles", lista: ["Kotlin", "Android Studio"] },
  { grupo: "Bases de datos", lista: ["PostgreSQL", "SQL Server", "MySQL", "Oracle SQL"] },
  { grupo: "Herramientas", lista: ["Git", "GitHub", "Visual Studio Code", "XAMPP", "Microsoft Office"] },
  { grupo: "Soporte técnico", lista: ["Mantenimiento", "Formateo", "Reparación de equipos", "Windows", "Linux (Ubuntu)"] },
];

export const formacion = {
  carrera: "Ingeniería de Sistemas",
  universidad: "Universidad César Vallejo",
  fechas: "2022 a 2026",
  estado: "Egresado, con bachiller y título en trámite",
};

export const certificados = [
  { nombre: "CyberOps Associate", anio: 2026 },
  { nombre: "Operating Systems Basics", anio: 2026 },
  { nombre: "CCNA: Introduction to Networks", anio: 2025 },
  { nombre: "Introducción a la Ciberseguridad", anio: 2025 },
  { nombre: "Introducción a la Ciencia de Datos e IA Moderna", anio: 2025 },
];
