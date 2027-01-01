export const contactEmail = "contacto@edukolea.com";
export const demoFormAction = "/api/contacto/";
export const contacts = { email: `mailto:${contactEmail}`, whatsapp: "https://wa.me/51906815008" };
// The first service is the main offer for school leaders; the rest are shown as "more lines".
export const featuredSlug = "revision_sesiones";
export const services = [
  { slug: "revision_sesiones", name: "Revisión de sesiones con IA", title: "Revisa las sesiones de tu colegio con fundamento", description: "EduKole lee los documentos de tu institución, revisa las sesiones de aprendizaje de tus docentes según el CNEB y te entrega observaciones fundamentadas. Tú pides correcciones o apruebas.", status: "Piloto en preparación · solicita una demo" },
  { slug: "aula_lista_ia", name: "AulaLista IA", title: "Para tus docentes: empezar la sesión con apoyo", description: "Tus docentes crean sesiones de aprendizaje con apoyo de inteligencia artificial y las adaptan a las necesidades de su aula.", status: "Disponible para demo" },
  { slug: "kolea_en_pares", name: "Kolea en Pares", title: "Aprender también es compartir", description: "Desarrollo de sesiones de aprendizaje entre pares, con agentes que pueden actuar como tutores.", status: "Alcance y disponibilidad por confirmar" },
  { slug: "kolea_reporta", name: "Kolea Reporta", title: "Una mirada a los reportes educativos", description: "Reportes estandarizados y apoyo para tareas relacionadas con SIAGIE mediante IA. La relación técnica con SIAGIE está por definir; no se ofrece integración.", status: "Alcance y disponibilidad por confirmar" },
] as const;
export type ServiceSlug = typeof services[number]["slug"];
export const featuredService = services[0];
export const moreServices = services.filter(service => service.slug !== featuredSlug);

// Public sources behind the facts in the "El reto" section, checked on 2026-12-31.
// Keep each text to what the source says; do not add requirements the MINEDU does not set.
export const leaderFacts = [
  {
    figure: "CGE 4",
    title: "Monitorear la práctica docente es parte de tu gestión",
    text: "La RM 189-2021-MINEDU pone énfasis en la planificación dentro del Compromiso de Gestión Escolar 4 e incluye el monitoreo de la práctica pedagógica docente con rúbricas u otros instrumentos.",
    source: "RM 189-2021-MINEDU",
    href: "https://repositorio.minedu.gob.pe/bitstream/handle/20.500.12799/9073/Compromisos%20de%20Gesti%C3%B3n%20Escolar%20R.%20M.%20N%C2%B0%20189-2021-MINEDU.pdf?sequence=1",
  },
  {
    figure: "40 % a 60 %",
    title: "del tiempo directivo se va en lo administrativo",
    text: "En un estudio del MINEDU implementado por la OEI (2021), los 45 directivos entrevistados dijeron dedicar entre 40 % y 60 % de su tiempo a actividades administrativas.",
    source: "MINEDU y OEI, 2021",
    href: "https://oei.int/wp-content/uploads/2022/02/resumen-estudio-sobre-practicas-de-liderazgo-escolar-vf-02022022.pdf",
  },
  {
    figure: "39 semanas",
    title: "lectivas en el año escolar 2027",
    text: "Las clases de 2027 irán del 8 de marzo al 17 de diciembre, con al menos 185 días lectivos. Más semanas significan más sesiones por revisar.",
    source: "El Peruano, sobre la RM 751-2026-MINEDU",
    href: "https://elperuano.pe/noticia/312089-ano-escolar-2027-ajustes-normativos-para-los-colegios",
  },
] as const;
