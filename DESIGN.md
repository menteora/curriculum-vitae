---
name: Luca D'Amico · CV
description: Sobrio editoriale con voce — un CV da leggere in fretta e da credere.
colors:
  paper: "#FBFAF7"
  sheet: "#EEEBE4"
  ink: "#1C1B19"
  muted: "#5E5B55"
  accent: "#0E505A"
  paper-dark: "#151514"
  sheet-dark: "#232220"
  ink-dark: "#ECE9E2"
  muted-dark: "#A8A39B"
  accent-dark: "#78C4C8"
  band: "#1C1B19"
  on-band: "#FBFAF7"
  band-dark: "#080807"
  on-band-dark: "#ECE9E2"
typography:
  name:
    fontFamily: "Source Serif 4, ui-serif, Georgia, serif"
    fontSize: "4.25rem"
    fontWeight: 560
    lineHeight: 1.08
    letterSpacing: "-0.012em"
  name-mobile:
    fontFamily: "Source Serif 4, ui-serif, Georgia, serif"
    fontSize: "2.75rem"
    fontWeight: 560
    lineHeight: 1.08
    letterSpacing: "-0.012em"
  statement:
    fontFamily: "Source Serif 4, ui-serif, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 400
    fontStyle: italic
    lineHeight: 1.3
  statement-mobile:
    fontFamily: "Source Serif 4, ui-serif, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    fontStyle: italic
    lineHeight: 1.3
  closing:
    fontFamily: "Source Serif 4, ui-serif, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 560
    lineHeight: 1.08
  headline:
    fontFamily: "Source Serif 4, ui-serif, Georgia, serif"
    fontSize: "2.625rem"
    fontWeight: 560
    lineHeight: 1.08
    letterSpacing: "-0.012em"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  control: "8px"
spacing:
  gutter-mobile: "20px"
  gutter-desktop: "48px"
  section-mobile: "56px"
  section-desktop: "96px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    height: "48px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
---

# Design

## Overview
Sobrio editoriale con voce: carta calda, inchiostro, un solo accento petrolio, titoli serif. La credibilità viene dall'ordine, il carattere dalla tipografia, non dalla decorazione. Il proprietario ha giudicato "anonima" la versione tutta sans su bianco puro con blu aziendale. Anti-riferimenti: fasce colorate a tutta pagina, figure geometriche e simboli decorativi (scartati dal proprietario come "pacchiani"), card ombreggiate, gradient.

## Colors
Neutri dominanti; `accent` solo per pulsanti, link, lettere PDCA e virgolette delle referenze. Le sezioni alternano `paper` e `sheet` (scarto tenuto visibile, ~1.15:1). La chiusura contatti è l'unica fascia scura e usa i token `band`/`on-band`: in tema scuro resta più scura della pagina invece di invertirsi in chiaro.

## Typography
Source Serif 4 (variabile, self-hosted) per nome, titoli e lettere PDCA a 560. Il corsivo serif (`statement`, 1.5–1.75rem) è riservato a una frase per referenza, citata alla lettera: la voce più espressiva sta sulle prove, non sulle affermazioni. La missione è un paragrafo `.lede`. Archivo variabile per testo, interfaccia e dati, con una scala corta: 14px note e date, 17px testo (`text-base`), 20px attacchi (`.lede`, nomi azienda, titoli PDCA). Due soli pesi: 400 e 600. Mai oltre 4.25rem. Cifre tabellari per anni e date. Niente maiuscole spaziate né sopratitoli.

## Layout
Mobile-first, una colonna; da 1024px griglia a 12 colonne (titolo a sinistra, contenuto a destra dove serve). Su desktop il titolo nella colonna sinistra resta in vista (`.aside`, sticky) mentre scorre il contenuto. Prima schermata mobile: foto, nome, ruolo, due pulsanti, mestieri con anni. Elenchi come righe separate da filetti sottili (`rule` al 15–25%).

## Elevation & Depth
Piatto: nessuna ombra sui contenuti.

## Components
- Pulsanti: un solo primario. "Scrivimi" pieno `accent` (l'obiettivo è il contatto); "CV in PDF" secondario bordato (`btn-line`). Raggio 8px, 48px. Nella fascia contatti stessa logica con `on-band`.
- Link: colore `accent`, sottolineati, area di tocco ≥44px.
- Referenze: frase scelta in corsivo serif con virgolette `accent`, firma, poi "Leggi la referenza completa" (`aria-expanded`, testo intero in `muted`) e "Vedi su LinkedIn".

## Do's and Don'ts
- Fai: una sola tinta d'accento (petrolio); contenuti dai dati di `cv-data.ts`.
- Non fare: forme o icone decorative accanto alle voci, fasce sature, titoli giganti.
