import { contactEmail } from "./content";

export const siteUrl = "https://edukolea.com/";
export const siteTitle = "EduKole | Revisión de sesiones de aprendizaje con IA para directores";
export const siteDescription =
  "EduKole ayuda a directores y equipos directivos a revisar las sesiones de aprendizaje de sus docentes según el CNEB, con observaciones fundamentadas. La aprobación siempre es del director. Solicita una demo.";

// Only verified information also presented on the landing page.
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}#organization`,
      name: "EduKole",
      url: siteUrl,
      logo: { "@type": "ImageObject", url: `${siteUrl}brand-icon.png`, width: 192, height: 192 },
      email: contactEmail,
      description: "Herramientas con inteligencia artificial para que directores, docentes y colegios revisen y preparen sesiones de aprendizaje.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}#website`,
      url: siteUrl,
      name: "EduKole",
      inLanguage: "es",
      publisher: { "@id": `${siteUrl}#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}#webpage`,
      url: siteUrl,
      name: siteTitle,
      description: siteDescription,
      inLanguage: "es",
      isPartOf: { "@id": `${siteUrl}#website` },
      about: { "@id": `${siteUrl}#organization` },
    },
  ],
};
