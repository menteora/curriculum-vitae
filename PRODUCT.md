# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: recruiter e HR italiani che valutano Luca D'Amico per un ruolo. Arrivano spesso da LinkedIn o da un link condiviso, molte volte dallo smartphone, e in pochi secondi devono capire ruolo, seniority, esperienza, certificazioni e come contattarlo o scaricare il CV.

## Product Purpose
Sito-CV personale pubblicato su www.damicoluca.it. Presenta il profilo professionale di Luca D'Amico e lo rende scaricabile (PDF via `#/pdf`, DOCX via `#/docx`). Successo: un recruiter capisce chi è e cosa sa fare nella prima schermata, trova le prove (esperienza, risultati, certificazioni, referenze) e lo contatta.

## Positioning
Profilo raro che unisce tre mestieri nella stessa persona e nella stessa azienda: Responsabile Sistemi Informativi (17+ anni), Scrum Master (7+ anni) e Chief Happiness Officer (4+ anni). Tecnologia, metodo (PDCA + Scrum) e benessere delle persone come un unico approccio.

## Operating Context
Lettura rapida su mobile, confronto con altri candidati su desktop, eventuale stampa/inoltro del CV in PDF o DOCX ai colleghi.

## Capabilities and Constraints
- React 18 + TypeScript + Vite, deploy su GitHub Pages dal branch `local` (workflow `.github/workflows/deploy.yml`, dominio in `public/CNAME`).
- Tutti i contenuti stanno in `cv-data.ts`: il design li legge, non li duplica.
- Export PDF (html2canvas sulle sezioni di `#pdf-content`) e DOCX (generato da `cv-data.ts`) da preservare.
- Tema chiaro/scuro con preferenza salvata.
- Lingua: italiano.

## Brand Commitments
Nome "Luca D'Amico"; foto reale in `public/avatar.jpg` (200×200). Nessuna identità visiva vincolante oltre a questo.

## Evidence on Hand
Contenuti reali in `cv-data.ts`: missione, aree di valore, 6 risultati (qualitativi, senza numeri), metodo PDCA in 4 fasi, definizione di valore, 8 competenze, 2 esperienze, 11 certificazioni/formazione con date, 4 referenze LinkedIn reali, target e ambiti. Non esistono metriche quantitative, loghi clienti o case study: non inventarli.

## Product Principles
- Chiarezza prima di tutto: ruolo, anni di esperienza e contatto visibili subito.
- Prove reali, non affermazioni: esperienza, certificazioni datate, referenze verificabili.
- Coerenza con il messaggio: un CV su ordine, chiarezza e persone deve essere ordinato, chiaro e umano.

## Accessibility & Inclusion
WCAG AA come base (contrasto, focus da tastiera, target touch ≥44px); il candidato lavora su D&I (PdR 125, ISO 30415), quindi l'accessibilità è parte della credibilità.
