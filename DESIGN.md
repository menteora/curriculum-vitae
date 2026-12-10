---
name: Luca D'Amico · CV
description: Manifesto umanista — tre mestieri, tre inchiostri sovrapposti in una persona.
colors:
  paper: "#F3F4F2"
  sheet: "#FFFFFF"
  ink: "#141416"
  muted: "#525258"
  cobalt: "#2346C8"
  ochre: "#F2B705"
  vermilion: "#CF341E"
  overprint-cobalt-ochre: "#1E7A4C"
  overprint-cobalt-vermilion: "#3A1D5C"
  overprint-ochre-vermilion: "#E8660A"
  paper-dark: "#111214"
  sheet-dark: "#1A1B1E"
  ink-dark: "#F0EFE9"
  cobalt-dark: "#4A69E8"
  vermilion-dark: "#C83824"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "5.5rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  pill: "9999px"
spacing:
  gutter-mobile: "20px"
  gutter-desktop: "48px"
  section-mobile: "56px"
  section-desktop: "96px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.sheet}"
---

# Design

## Overview
Il CV è una serie di manifesti nella tradizione grafica industriale umanista italiana: tecnologia e persone sulla stessa pagina. L'idea che regge tutto: **tre mestieri, tre forme, tre inchiostri**. Quadrato cobalto = sistemi informativi, triangolo ocra = metodo (Scrum/PDCA), cerchio vermiglio = persone (Chief Happiness Officer). Dove due forme si sovrappongono nasce un terzo colore, come una sovrastampa. Il tono è sicuro, ordinato e caldo, mai aziendale-generico.

Anti-riferimenti: template profilo con card ombreggiate, gradient blu, griglie di icone; terminale "da sviluppatore"; crema + serif + ruggine.

## Colors
Strategia a palette piena: i colori occupano fasce intere a tutta larghezza (missione = vermiglio, metodo = ocra, target/ambiti = cobalto, contatti = inchiostro), non accenti sparsi. Il fondo è carta bianco freddo (`paper`), con il foglio bianco (`sheet`) per le sezioni alternate e il campo della figura. Nessun grigio misto: il testo secondario usa `muted`. I colori di sovrastampa (`overprint-*`) compaiono solo dove due forme si incrociano. In tema scuro la sovrapposizione tripla diventa `ink-dark` per non sparire nel fondo. Testo su ocra sempre in `ink` fisso (#141416), anche in tema scuro.

## Typography
Una sola famiglia, Archivo variabile, self-hosted in `public/fonts/`. Due voci: display a 800, tracking -0.02em, interlinea 1 per nomi e titoli di sezione; testo a 400, 17px, 1.6. Cifre tabellari (`.num`) per anni e date. Niente sopratitoli o etichette maiuscole spaziate sopra i titoli.

## Layout
Mobile-first, una colonna sotto 1024px; da 1024px griglia a 12 colonne, max 76rem. Il primo viewport mobile deve mostrare figura, nome, ruolo, i tre mestieri con gli anni e i due pulsanti sopra la piega (≤844px). Le sezioni alternano campi pieni e carta; più spazio sopra un titolo che sotto. Gli elenchi sono righe separate da filetti (2px inchiostro in testa, 1px al 20% tra le righe), mai card.

## Elevation & Depth
Piatto. Nessuna ombra sugli elementi di contenuto; la profondità viene dalla sovrastampa delle forme e dall'alternanza di campi. Unica ombra: il toast "Preparo il documento…".

## Shapes
Le tre forme sono il sistema di segni: ogni voce collegata a un mestiere porta la sua forma (componente `Shape`, campo `trade` in `cv-data.ts`). La figura grande (`TradesFigure`) disegna le sovrapposizioni come forme ritagliate, non con blend mode, così regge PDF e tema scuro. Forme a scala di pagina possono uscire dal bordo di una fascia (triangolo sovrastampato nella missione, solo desktop). Pulsanti a pillola; nessun altro raggio.

## Components
- **Pulsanti primari** (`.btn-solid`): pillola piena inchiostro, 48px, i due pulsanti "Scrivimi" e "CV in PDF" hanno lo stesso trattamento e la stessa larghezza.
- **Link** (`.link`): sottolineati, area di tocco ≥44px.
- **Righe elenco**: forma del mestiere + testo + eventuale durata a destra in cifre tabellari.
- **Referenze**: virgolette vermiglio grandi, estratto con "Leggi tutto" (`aria-expanded`).
- **Navigazione**: in header da 1024px; sotto, striscia scorrevole di pillole dopo l'hero. L'header si nasconde scorrendo verso il basso.

## Do's and Don'ts
- Fai: assegna ogni nuova voce a un mestiere nei dati, non nel componente.
- Fai: tieni le azioni principali (email, PDF) a pari peso.
- Non fare: card con ombra, gradient, icone in tessere, barre colorate su un solo lato.
- Non fare: colori di sovrastampa fuori dalle intersezioni delle forme.
- Non fare: testo bianco su ocra.
