import Link from "next/link";

export default function NotFound() {
  return <main id="main" className="not-found page-shell"><span className="not-found__code">404</span><p className="eyebrow">PÁGINA NO ENCONTRADA</p><h1>Esta historia no está en el archivo.</h1><p>Comprueba la dirección o vuelve a las secciones de la revista.</p><div className="not-found__links"><Link className="button button--mint" href="/">Ir al inicio</Link><Link className="text-link" href="/buscar">Buscar en la revista →</Link></div></main>;
}
