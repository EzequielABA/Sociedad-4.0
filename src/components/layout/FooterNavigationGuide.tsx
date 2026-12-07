"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";

export function FooterNavigationGuide() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const openedFromTriggerRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const closeDialog = () => dialogRef.current?.close();

  return <>
    <button ref={triggerRef} className="site-footer__guide-trigger" type="button" aria-haspopup="dialog" onClick={() => { openedFromTriggerRef.current = true; dialogRef.current?.showModal(); }}>
      <span><span>¿Buscas una página?</span><strong>Abre la guía del sitio</strong></span>
      <ArrowUpRight size={18} aria-hidden="true" />
    </button>
    <dialog
      ref={dialogRef}
      className="footer-guide"
      aria-labelledby="footer-guide-title"
      aria-describedby="footer-guide-description"
      onClose={() => {
        if (openedFromTriggerRef.current) triggerRef.current?.focus({ preventScroll: true });
        openedFromTriggerRef.current = false;
      }}
      onClick={(event) => { if (event.target === event.currentTarget) closeDialog(); }}
    >
      <div className="footer-guide__inner">
        <header className="footer-guide__header">
          <div><p className="eyebrow">GUÍA RÁPIDA · SOCIEDAD 4.0</p><span className="footer-guide__count">02 DESTINOS</span></div>
          <button className="footer-guide__close" type="button" aria-label="Cerrar guía" autoFocus onClick={closeDialog}><X size={20} aria-hidden="true" /></button>
        </header>
        <h2 id="footer-guide-title">¿Qué quieres <em>encontrar?</em></h2>
        <p id="footer-guide-description" className="footer-guide__intro">Las dos páginas están enlazadas aquí mismo, en el pie de página, y también en el menú «Secciones» de la cabecera.</p>
        <div className="footer-guide__routes">
          <section className="footer-guide__route" aria-labelledby="footer-guide-project">
            <span className="footer-guide__number">01</span>
            <p className="eyebrow">EL PROYECTO</p>
            <h3 id="footer-guide-project">Sobre el proyecto</h3>
            <p>Consulta la introducción, los objetivos, la metodología y la conclusión de la revista.</p>
            <p className="footer-guide__location"><span>RUTA</span><strong>Pie de página <b>→</b> Sobre el proyecto</strong></p>
            <Link href="/sobre-nosotros" onClick={closeDialog}>Ir a Sobre el proyecto <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </section>
          <section className="footer-guide__route" aria-labelledby="footer-guide-team">
            <span className="footer-guide__number">02</span>
            <p className="eyebrow">LAS PERSONAS</p>
            <h3 id="footer-guide-team">Equipo</h3>
            <p>Encuentra los perfiles, responsabilidades y artículos de cada integrante.</p>
            <p className="footer-guide__location"><span>RUTA</span><strong>Pie de página <b>→</b> Equipo</strong></p>
            <Link href="/equipo" onClick={closeDialog}>Ver equipo editorial <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </section>
        </div>
        <p className="footer-guide__menu-note"><span>También:</span> abre «Secciones» arriba y elige «Sobre el proyecto» o «Equipo editorial».</p>
      </div>
    </dialog>
  </>;
}
