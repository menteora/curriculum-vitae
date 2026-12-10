---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["App.tsx"]
---

# Surface brief: CV one-page (index.html → App.tsx)

Scope: redesign completo della pagina CV, mobile-first. Mode: persuade. Audience: recruiter/HR (vedi PRODUCT.md). Job: capire in una schermata chi è Luca, trovare le prove, contattarlo o scaricare il CV. Proof: contenuti reali di cv-data.ts. Constraints: export PDF/DOCX, tema chiaro/scuro, deploy GitHub Pages. Primary actions: "Scrivimi" (mailto) e "Scarica CV PDF" (#/pdf) affiancate, peso pari.

## Direction contract

THESIS: Il CV come serie di manifesti umanisti-tecnologici della tradizione grafica industriale italiana: tre mestieri, tre figure geometriche che si sovrappongono in una persona. Rifiuta il template profilo con card, gradient blu e icone in griglia.

OWN-WORLD: Strategia Full palette, campiture piene a scala di pagina. Blu cobalto = sistemi informativi (quadrato), giallo ocra = metodo Scrum/PDCA (triangolo), vermiglio = persone/CHO (cerchio), inchiostro quasi nero, fondo carta bianco freddo. Le sovrapposizioni generano un terzo colore come una sovrastampa (verde, viola, arancio; tripla in inchiostro). Archivo variabile: display pesante e serrato, testo a 400. Nessuna card con ombra: fasce piene, filetti, figure.

STORY: Il recruiter vede nome, foto, ruolo e la figura dei tre mestieri con gli anni; capisce che è un profilo raro; scorre fasce colorate (missione, valore, risultati, metodo PDCA, esperienza, formazione, referenze); scrive o scarica il PDF.

FIRST VIEWPORT: Mobile 390px: barra con nome e tema; figura di tre forme sovrapposte su fascia bianca a tutta larghezza (~31% altezza: ridotta di proposito dal ~44% iniziale per tenere entrambi i pulsanti sopra la piega); nome a 44px, ruolo, città; legenda dei tre mestieri con anni; due pulsanti affiancati Scrivimi / Scarica CV. Desktop: figura a destra su campo bianco pieno fino al bordo, testo a sinistra su griglia 12 colonne.

FORM: Pick card (top grounded candidate: tradizione grafica industriale umanista italiana), list position 1. seed:4dc4fccb6e6ce06c. Raises: modulo di griglia rigoroso (da brick instructions), ogni voce porta la sua data/durata (da brine calendar), palette senza grigi misti (da Riley), cifre tabellari (da event display).

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
