"use client";

import Fuse from "fuse.js";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { normalizeForMatch } from "@/lib/markdown";
import type { SearchResult } from "@/lib/content.server";

export function SearchExperience({ index, initialQuery, initialResults }: { index: SearchResult[]; initialQuery: string; initialResults: SearchResult[] }) {
  const [query, setQuery] = useState(initialQuery);
  const fuse = useMemo(() => new Fuse(index.map((item) => ({ ...item, _search: normalizeForMatch(`${item.title} ${item.description} ${item.category} ${item.tags.join(" ")} ${item.body}`) })), { keys: ["_search"], threshold: 0.3, ignoreLocation: true }), [index]);
  const results = useMemo(() => {
    if (!query.trim()) return initialQuery ? initialResults : [];
    const ignoredWords = new Set(["de", "del", "la", "las", "el", "los", "en", "y", "o", "por", "para", "con", "un", "una", "al"]);
    const terms = normalizeForMatch(query).split(" ").filter((term) => term && !ignoredWords.has(term));
    return fuse.search(normalizeForMatch(query), { limit: 30 })
      .filter(({ item }) => terms.every((term) => item._search.includes(term)))
      .map((result) => result.item);
  }, [fuse, initialQuery, initialResults, query]);
  return <div className="search-experience">
    <form className="search-form" action="/buscar" method="get" role="search"><label htmlFor="site-search">Busca por tema, título o palabra</label><div><Search size={20} aria-hidden="true" /><input id="site-search" name="q" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ej.: inteligencia artificial" autoComplete="off"/><button type="button" className="search-clear" onClick={() => setQuery("")} aria-label="Borrar búsqueda" disabled={!query}><X size={17} /></button><button className="button button--mint" type="submit">Buscar</button></div></form>
    <p className="search-count" aria-live="polite">{query.trim() ? `${results.length} ${results.length === 1 ? "resultado" : "resultados"}` : "Introduce una palabra o frase para explorar la revista."}</p>
    {results.length > 0 ? <ol className="search-results">{results.map((item) => <li key={item.id}><div><span className="eyebrow">{item.category}</span><h2><Link href={item.href}>{item.title}</Link></h2><p>{item.description || item.body.slice(0, 220)}</p><Link className="text-link" href={item.href}>Abrir publicación</Link></div><span className="search-result__id">{item.id}</span></li>)}</ol> : query.trim() ? <div className="empty-state"><span className="eyebrow">SIN COINCIDENCIAS</span><h2>No encontramos «{query}».</h2><p>Prueba con otros términos, por ejemplo «democracia», «trabajo» o «riqueza».</p></div> : null}
  </div>;
}
