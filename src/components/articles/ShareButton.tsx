"use client";

import { useState } from "react";
import { Link2, Share2 } from "lucide-react";

export function ShareButton({ title }: { title: string }) {
  const [message, setMessage] = useState("");
  const [manualUrl, setManualUrl] = useState("");

  async function copyLink(url: string) {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(url);
        return true;
      } catch {
        // Continue with the compatibility fallback below.
      }
    }

    const field = document.createElement("textarea");
    field.value = url;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch { copied = false; }
    field.remove();
    return copied;
  }

  async function share() {
    const url = window.location.href;
    setMessage("Preparando enlace…");
    setManualUrl("");
    const isMobileDevice = /android|iphone|ipad|ipod/i.test(navigator.userAgent)
      || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    if (navigator.share && isMobileDevice) {
      try {
        await navigator.share({ title, url });
        setMessage("Enlace compartido.");
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          setMessage("Compartir cancelado.");
          return;
        }
      }
    }

    if (await copyLink(url)) {
      setMessage("Enlace copiado al portapapeles.");
    } else {
      setMessage("No se pudo copiar automáticamente. Selecciona el enlace para copiarlo.");
      setManualUrl(url);
    }
  }

  return <div className="share-control">
    <button className="share-button" type="button" onClick={share}><Share2 size={16} aria-hidden="true" /><span>Compartir</span><Link2 size={14} aria-hidden="true" /></button>
    {message && <span className={`share-status${manualUrl ? " share-status--fallback" : ""}`} role="status" aria-live="polite">{message}</span>}
    {manualUrl && <input className="share-control__url" type="text" aria-label="Enlace del artículo para copiar" readOnly value={manualUrl} onFocus={(event) => event.currentTarget.select()} />}
  </div>;
}
