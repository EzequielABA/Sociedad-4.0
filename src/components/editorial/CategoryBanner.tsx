export function CategoryBanner({ title, description, eyebrow = "SOCIEDAD 4.0 · TEMAS" }: { title: string; description: string; eyebrow?: string }) {
  return <header className="category-banner"><div className="category-banner__inner"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></div></header>;
}
