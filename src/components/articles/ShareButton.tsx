"use client";

import { useState } from "react";
import { Link2, Share2 } from "lucide-react";

export function ShareButton({ title }: { title: string }) {
  const [message, setMessage] = useState("");
  async function share() {
    const url = window.location.href;
    if (navigator.share && navigator.maxTouchPoints > 0) {
      try { await navigator.share({ title, url }); setMessage("Enlace compartido."); }
      catch (error) { if (error instanceof Error && error.name !== "AbortError") setMessage("No se pudo compartir. Puedes copiar el enlace desde el navegador."); }
      return;
    }
    try { await navigator.clipboard.writeText(url); setMessage("Enlace copiado."); }
    catch { setMessage("No se pudo copiar el enlace en este navegador."); }
  }
  return <div className="share-control"><button className="share-button" type="button" onClick={share}><Share2 size={16} aria-hidden="true" /><span>Compartir</span><Link2 size={14} aria-hidden="true" /></button><span className="sr-only" role="status" aria-live="polite">{message}</span></div>;
}
