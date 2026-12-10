---
name: Luca D'Amico · CV
description: Sobrio editoriale con voce — un CV da leggere in fretta e da credere.
colors:
  paper: "#FBFAF7"
  sheet: "#F3F1EC"
  ink: "#1C1B19"
  muted: "#5E5B55"
  accent: "#0E505A"
  paper-dark: "#151514"
  sheet-dark: "#1E1D1C"
  ink-dark: "#ECE9E2"
  muted-dark: "#A8A39B"
  accent-dark: "#78C4C8"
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
    fontSize: "2.5rem"
    fontWeight: 400
    fontStyle: italic
    lineHeight: 1.3
  statement-mobile:
    fontFamily: "Source Serif 4, ui-serif, Georgia, serif"
    fontSize: "1.75rem"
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
Neutri dominanti; `accent` solo per pulsanti, link, lettere PDCA e virgolette delle referenze. Le sezioni alternano `paper` e `sheet`; la chiusura contatti è l'unica fascia scura (`ink`).

## Typography
Source Serif 4 (variabile, self-hosted) per nome, titoli e lettere PDCA a 560; la missione in corsivo serif. Archivo variabile per testo (400, 17px), interfaccia e dati. Mai oltre 4.25rem. Cifre tabellari per anni e date. Niente maiuscole spaziate né sopratitoli.

## Layout
Mobile-first, una colonna; da 1024px griglia a 12 colonne (titolo a sinistra, contenuto a destra dove serve). Prima schermata mobile: foto, nome, ruolo, due pulsanti, mestieri con anni. Elenchi come righe separate da filetti sottili (`rule` al 15–25%).

## Elevation & Depth
Piatto: nessuna ombra sui contenuti.

## Components
- Pulsanti primari "Scrivimi" e "CV in PDF": stesso trattamento, pieni `accent`, raggio 8px, 48px.
- Link: colore `accent`, sottolineati, area di tocco ≥44px.
- Referenze: estratto con "Leggi tutto" (`aria-expanded`).

## Do's and Don'ts
- Fai: una sola tinta d'accento (petrolio); contenuti dai dati di `cv-data.ts`.
- Non fare: forme o icone decorative accanto alle voci, fasce sature, titoli giganti.
