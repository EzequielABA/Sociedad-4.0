import Link from "next/link";
import { FooterNavigationGuide } from "@/components/layout/FooterNavigationGuide";

const links = [["Sobre el proyecto", "/sobre-nosotros"], ["Equipo", "/equipo"], ["Fuentes", "/fuentes"], ["Datos", "/datos"]] as const;

export function SiteFooter() {
  return <footer className="site-footer"><div className="site-footer__top"><div><p className="eyebrow">SOCIEDAD 4.0 · EDICIÓN DICIEMBRE 2026</p><p className="site-footer__motto">El futuro ya está aquí.<br /><strong>¿Estamos preparados?</strong></p></div><div className="site-footer__navigation"><nav aria-label="Enlaces del pie">{links.map(([title, href]) => <Link key={href} href={href}>{title}</Link>)}</nav><FooterNavigationGuide /></div></div><div className="site-footer__bottom"><span>Historia Universal 101 · ITLA · C3-2026</span><span>Docente: Alexis Batista</span><span>Marca gráfica provisional para revisión local.</span></div></footer>;
}
