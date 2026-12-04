import type { CategoryDefinition } from "@/types/content";

export const categoryDefinitions: CategoryDefinition[] = [
  {
    path: "/tecnologia",
    title: "Revolución tecnológica",
    description: "La tecnología cambia el trabajo, la economía y la vida cotidiana. Estas historias preguntan quién participa de esa transformación.",
    mainArticleIds: ["article-01", "article-02", "article-03", "article-04"],
    relatedArticleIds: ["article-06", "article-09", "article-10", "article-11"],
  },
  {
    path: "/economia",
    title: "Riqueza y desigualdad",
    description: "Una mirada a la distribución de la riqueza y a las estructuras económicas que organizan sus oportunidades.",
    mainArticleIds: ["article-05", "article-06", "article-08"],
    relatedArticleIds: ["article-03", "article-04", "article-11"],
  },
  {
    path: "/democracia",
    title: "Democracia y sociedad",
    description: "Debates sobre ciudadanía, poder, información y las formas de participación en el mundo contemporáneo.",
    mainArticleIds: ["article-07"],
    relatedArticleIds: ["article-08", "article-12"],
  },
  {
    path: "/educacion",
    title: "Educación y conocimiento",
    description: "El acceso a la educación y a las herramientas digitales puede abrir oportunidades o profundizar brechas.",
    mainArticleIds: ["article-09"],
    relatedArticleIds: ["article-04", "article-10"],
  },
  {
    path: "/republica-dominicana",
    title: "República Dominicana",
    description: "La transformación digital dominicana, sus avances y los desafíos de ampliar sus beneficios.",
    mainArticleIds: ["article-10"],
    relatedArticleIds: ["article-09", "article-11"],
  },
  {
    path: "/america-latina",
    title: "América Latina",
    description: "Infraestructura, capacidades y decisiones públicas que influyen en el lugar de la región ante la IA.",
    mainArticleIds: ["article-11"],
    relatedArticleIds: ["article-10"],
  },
  {
    path: "/opinion",
    title: "Opinión",
    description: "Una reflexión editorial sobre tecnología, igualdad y las decisiones que definen el futuro común.",
    mainArticleIds: ["article-12"],
    relatedArticleIds: [],
  },
];

export const categoryByPath = new Map(categoryDefinitions.map((item) => [item.path, item]));
