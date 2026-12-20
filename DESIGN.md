---
name: Millesimo
description: Landing page per un SaaS di gestione condominiale, sobria e professionale, con una demo di ripartizione al millesimo.
colors:
  cielo-deep: "#1f4a76"
  cielo: "#2a5a8c"
  cielo-pale: "#d9e6f3"
  cielo-mist: "#eef4fa"
  miele: "#f4b942"
  notte: "#0e1c2b"
  carta: "#f2f5f9"
  bianco: "#ffffff"
  testo-secondario: "#475569"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, ui-sans-serif, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, ui-sans-serif, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, ui-sans-serif, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  md: "4px"
  card: "8px"
  bar: "2px"
spacing:
  sm: "12px"
  md: "24px"
  lg: "48px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.cielo}"
    textColor: "{colors.bianco}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-accent:
    backgroundColor: "{colors.miele}"
    textColor: "{colors.notte}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-outline-on-dark:
    backgroundColor: "transparent"
    textColor: "{colors.bianco}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  card-demo:
    backgroundColor: "{colors.bianco}"
    textColor: "{colors.notte}"
    rounded: "{rounded.card}"
    padding: "28px"
---

# Design System: Millesimo

## Overview

**Creative North Star: "Lo studio ben tenuto"**

Una landing da studio professionale ordinato: superfici piene, tabelle leggibili e un tono rassicurante per chi gestisce i soldi di altre persone. Il colore pieno (Cielo profondo) fa da fondo ai momenti di decisione, hero e iscrizione. Il resto della pagina resta chiaro e quieto. L'unico elemento memorabile è la demo di ripartizione nella hero: un pannello bianco con importi tabulari che si ricalcolano al millesimo.

Niente sfumature, niente vetro, niente ombre decorative. La profondità viene dal contrasto tra blocchi pieni e superfici bianche.

**Key Characteristics:**
- Blocchi di colore pieno alternati a sezioni chiare, un solo accento (Miele) per l'azione.
- Titoli in grotesque ampio e pesante, corpo in sans neutra.
- Cifre sempre tabulari dove compaiono importi o millesimi.
- Raggi appena accennati: 4px sui controlli, 8px sui pannelli.

## Colors

Una palette fredda di blu acciaio, sobria e non elettrica, con un solo caldo di segnale.

### Primary
- **Cielo profondo** (#1f4a76): fondo di hero, header e blocco di iscrizione; testo bianco sopra (9,1:1).
- **Cielo** (#2a5a8c): colore d'azione sui fondi chiari: pulsanti primari, icone, barre dati, numeri dei passi (bianco sopra 7,1:1).
- **Cielo pallido** (#d9e6f3) e **Cielo nebbia** (#eef4fa): binari delle barre e superfici tinte.

### Secondary
- **Miele** (#f4b942): l'accento d'azione sui fondi scuri, solo per il CTA e per i segni di spunta. Testo scuro sopra (9,7:1).

### Neutral
- **Notte** (#0e1c2b): fondo scuro della sezione prezzo e del footer, e testo principale.
- **Carta** (#f2f5f9): sfondo della pagina, freddo e leggermente azzurro.
- **Bianco** (#ffffff): pannelli, form e sezione "Come funziona".
- **Testo secondario** (#475569): descrizioni e note (≥4,5:1 su Carta e Bianco).

### Named Rules
**The One Warm Voice Rule.** Miele compare solo come azione o conferma sui fondi scuri. Mai come decorazione, mai su fondi chiari.

**The Text-On-Color Rule.** Sui fondi colorati il testo secondario deriva dal bianco con opacità, mai da un grigio.

## Typography

**Display Font:** Bricolage Grotesque (con Hanken Grotesk e sans di sistema come riserva)
**Body Font:** Hanken Grotesk (con sans di sistema come riserva)

**Character:** un titolo largo e pesante contro un corpo sobrio e leggibile. Le due famiglie sono distinte ma non in conflitto.

### Hierarchy
- **Display** (800, da 3rem a 4.5rem, 0.95): solo il titolo della hero.
- **Headline** (800, da 2.25rem a 3rem, 1.1): titoli di sezione.
- **Title** (700, 1.5rem, 1.2): titoli dei passi e delle carte.
- **Body** (400, 1rem, 1.5): testo corrente, larghezza massima circa 65 caratteri; il paragrafo lead sale a 1.125rem.
- **Label** (600, 0.875rem): nomi di unità, etichette dei campi.

### Named Rules
**The Tabular Figures Rule.** Importi, millesimi e conteggi usano cifre tabulari (`.tnum`) per non farsi muovere dai valori che cambiano.

## Layout

Contenitore centrato (UContainer di Nuxt UI), sezioni separate da 80px su mobile e 112px da 1024px in su. La hero è a 12 colonne da 1024px: 5 al testo, 7 al pannello demo; sotto si impila. Le funzioni stanno su una griglia a 3 colonne con due carte larghe due colonne. Prezzo e iscrizione dividono la riga in due metà uguali. Il testo è allineato a sinistra, mai centrato.

## Elevation & Depth

Piatto per default: la profondità viene dal contrasto tra fondi pieni e superfici bianche. Un'unica ombra, riservata al pannello demo nella hero.

### Shadow Vocabulary
- **Pannello sospeso** (`box-shadow: 0 25px 50px -12px rgb(14 28 43 / 0.3)`): solo il pannello demo, perché si stacchi dal fondo pieno.

### Named Rules
**The Flat-By-Default Rule.** Carte e form non hanno ombra; usano bordo sottile (outline) o fondo bianco su Carta.

## Shapes

Forme ferme e rettilinee. Controlli a 4px (`--ui-radius: 0.25rem`), pannelli a 8px, binari delle barre dati a 2px. Gli angoli si vedono appena: servono a togliere durezza, non a dare morbidezza. I passi usano un filetto superiore di 4px in Cielo invece di una carta.

## Components

### Buttons
- **Shape:** raggio 4px, dimensione `xl` nei CTA di sezione.
- **Primary:** Cielo (#2a5a8c) con testo bianco, sui fondi chiari (prezzo, iscrizione).
- **Accent:** Miele con testo Notte, sui fondi scuri (header e hero).
- **Outline su fondo scuro:** sfondo trasparente, testo bianco, bordo bianco al 60%; al passaggio si schiarisce con bianco al 10%.
- **Focus:** contorno bianco sui fondi scuri, contorno di sistema sui chiari.

### Cards / Containers
- **Pannello demo:** bianco, raggio 8px, padding 20px (28px da 640px), ombra sospesa.
- **Carte funzione:** UPageCard in variante outline, icona Cielo, titolo in Bricolage 700.
- **Form:** pannello bianco a 8px, campi `xl` a tutta larghezza.

### Inputs / Fields
- **Style:** campi di Nuxt UI, etichetta sopra, asterisco sui campi obbligatori.
- **Errore:** messaggio sotto il campo, in italiano, con la correzione richiesta.

### Navigation
- Header in Cielo profondo, link bianchi all'80% che diventano bianchi al passaggio. Su mobile si apre uno slideover.

### Barra di ripartizione (componente distintivo)
Binario Cielo pallido alto 10px con riempimento Cielo che si scala in orizzontale (300ms, ease-out, disattivato con movimento ridotto). A destra millesimi e importo, in cifre tabulari.

## Do's and Don'ts

### Do:
- **Do** usare Cielo profondo (#1f4a76) per i fondi pieni e Cielo (#2a5a8c) per le azioni sui fondi chiari.
- **Do** tenere Miele (#f4b942) solo su fondi scuri, come azione o conferma.
- **Do** usare cifre tabulari per ogni importo e millesimo.
- **Do** dare ai controlli raggio 4px e ai pannelli 8px.
- **Do** verificare ≥4,5:1 sul testo su fondo colorato.

### Don't:
- **Don't** usare sfumature, testo sfumato, vetro o ombre decorative.
- **Don't** usare un blu elettrico o un giallo saturo: sono stati scartati come poco professionali; il verde petrolio è stato scartato perché troppo verde.
- **Don't** usare Miele su fondi chiari né testo bianco su un pulsante bianco: su fondo scuro l'outline resta trasparente.
- **Don't** usare angoli oltre 8px né forme a pillola: il carattere è sobrio, non morbido.
- **Don't** centrare i titoli di sezione.
