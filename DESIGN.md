---
name: Luca D'Amico · CV
description: Sobrio editoriale — un CV da leggere in fretta e da credere.
colors:
  paper: "#FFFFFF"
  sheet: "#F6F7F9"
  ink: "#16181D"
  muted: "#585D6B"
  accent: "#1E3A8A"
  paper-dark: "#0F1115"
  sheet-dark: "#171A20"
  ink-dark: "#E8E9EC"
  muted-dark: "#A0A5B2"
  accent-dark: "#93AAEE"
typography:
  name:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.25rem"
    fontWeight: 620
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  name-mobile:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 620
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  statement:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.625rem"
    fontWeight: 620
    lineHeight: 1.05
    letterSpacing: "-0.02em"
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
Sobrio editoriale: fondo bianco, testo inchiostro, un solo accento blu scuro. La credibilità viene dall'ordine, non dalla decorazione. Anti-riferimenti: fasce colorate a tutta pagina, figure geometriche e simboli decorativi (scartati dal proprietario come "pacchiani"), card ombreggiate, gradient.

## Colors
Neutri dominanti; `accent` solo per pulsanti, link, lettere PDCA e virgolette delle referenze. Le sezioni alternano `paper` e `sheet`; la chiusura contatti è l'unica fascia scura (`ink`).

## Typography
Archivo variabile self-hosted. Titoli a 620, mai oltre 4.25rem; testo a 400, 17px. Cifre tabellari per anni e date. Niente maiuscole spaziate né sopratitoli.

## Layout
Mobile-first, una colonna; da 1024px griglia a 12 colonne (titolo a sinistra, contenuto a destra dove serve). Prima schermata mobile: foto, nome, ruolo, due pulsanti, mestieri con anni. Elenchi come righe separate da filetti sottili (`rule` al 15–25%).

## Elevation & Depth
Piatto: nessuna ombra sui contenuti.

## Components
- Pulsanti primari "Scrivimi" e "CV in PDF": stesso trattamento, pieni `accent`, raggio 8px, 48px.
- Link: colore `accent`, sottolineati, area di tocco ≥44px.
- Referenze: estratto con "Leggi tutto" (`aria-expanded`).

## Do's and Don'ts
- Fai: una sola tinta d'accento; contenuti dai dati di `cv-data.ts`.
- Non fare: forme o icone decorative accanto alle voci, fasce sature, titoli giganti.
