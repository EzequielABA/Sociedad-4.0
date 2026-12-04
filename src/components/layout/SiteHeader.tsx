"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { ThemeControl } from "@/components/ui/ThemeControl";

const navigation = [
  ["Tecnología", "/tecnologia"], ["Economía", "/economia"], ["Democracia", "/democracia"],
  ["Educación", "/educacion"], ["República Dominicana", "/republica-dominicana"], ["América Latina", "/america-latina"],
  ["Opinión", "/opinion"], ["Noticias", "/noticias"], ["Datos", "/datos"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    const first = panel?.querySelector<HTMLElement>("a,button");
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    first?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); triggerRef.current?.focus(); }
      if (event.key === "Tab" && panel) {
        const focusable = [...panel.querySelectorAll<HTMLElement>('a[href],button:not([disabled])')];
        if (focusable.length === 0) return;
        const firstItem = focusable[0], lastItem = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === firstItem) { event.preventDefault(); lastItem.focus(); }
        else if (!event.shiftKey && document.activeElement === lastItem) { event.preventDefault(); firstItem.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = oldOverflow; document.removeEventListener("keydown", onKey); if (open) previous?.focus(); };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="site-header__top"><Link href="/" aria-label="Sociedad 4.0, inicio"><Image className="site-header__logo site-header__logo--dark" src="/images/branding/logo-horizontal.svg" width={778} height={125} alt="Sociedad 4.0" priority /><Image className="site-header__logo site-header__logo--light" src="/images/branding/logo-horizontal-light.svg" width={778} height={125} alt="" aria-hidden="true" priority /></Link><span className="site-header__edition">PRIMERA EDICIÓN <b>·</b> DICIEMBRE 2026</span></div>
        <div className="site-header__bottom">
          <button ref={triggerRef} className="icon-button menu-trigger" type="button" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(true)}><Menu size={19} aria-hidden="true" /><span>Secciones</span></button>
          <nav className="desktop-nav" aria-label="Secciones principales">{navigation.slice(0, 6).map(([title, href]) => <Link key={href} href={href}>{title}</Link>)}</nav>
          <div className="site-header__tools"><Link className="icon-button search-link" href="/buscar" aria-label="Buscar"><Search size={19} aria-hidden="true" /></Link><ThemeControl /></div>
        </div>
      </header>
      {open && <div className="menu-scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) { setOpen(false); triggerRef.current?.focus(); } }}>
        <nav ref={panelRef} className="site-menu" id="site-navigation" role="dialog" aria-modal="true" aria-label="Menú de secciones">
          <div className="site-menu__head"><span className="eyebrow">EXPLORA LA REVISTA</span><button className="icon-button" onClick={() => { setOpen(false); triggerRef.current?.focus(); }} aria-label="Cerrar menú"><X size={20} /></button></div>
          <ul>{navigation.map(([title, href], index) => <li key={href}><span>{String(index + 1).padStart(2, "0")}</span><Link href={href} onClick={() => setOpen(false)}>{title}</Link></li>)}</ul>
          <div className="site-menu__extras"><Link href="/curiosidades" onClick={() => setOpen(false)}>¿Sabías que?</Link><Link href="/videos" onClick={() => setOpen(false)}>En video</Link><Link href="/sobre-nosotros" onClick={() => setOpen(false)}>Sobre el proyecto</Link><Link href="/equipo" onClick={() => setOpen(false)}>Equipo editorial</Link><Link href="/fuentes" onClick={() => setOpen(false)}>Fuentes</Link></div>
          <p className="site-menu__motto">El futuro ya está aquí.<br /><strong>¿Estamos preparados?</strong></p>
        </nav>
      </div>}
    </>
  );
}
