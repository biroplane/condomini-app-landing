# Millesimo — landing page

Landing page in italiano per **Millesimo**, un SaaS che aiuta gli amministratori di condominio a gestire le unità immobiliari, ripartire le spese per tabella millesimale e automatizzare rate, solleciti e rendiconto.

> Nome, prezzo (taglie S/M/L/XL per condominio, 2–30 € al mese, fatturazione annuale) e claim su GDPR, backup e funzioni sono **segnaposto non confermati**. Vedi [PRODUCT.md](PRODUCT.md).

## Stack

- [Nuxt 4](https://nuxt.com) (Vue 3, TypeScript)
- [Nuxt UI 4](https://ui.nuxt.com) per i componenti
- [Tailwind CSS 4](https://tailwindcss.com)
- [@nuxt/fonts](https://fonts.nuxt.com) con Google Fonts: Bricolage Grotesque (titoli) e Hanken Grotesk (testo)
- [Zod](https://zod.dev) per la validazione del form
- Icone Lucide tramite Iconify

Solo tema chiaro (`colorMode` disattivato).

## Sezioni

Tutte in `app/components/` e montate da `app/app.vue`:

| Componente | Contenuto |
|---|---|
| `SiteHeader` | Navigazione e CTA, menu a scorrimento su mobile |
| `HeroSection` | Titolo e demo interattiva: importo, tabella millesimale (Generale, Scale, Ascensore) e quota di ogni unità |
| `FeaturesSection` | Sei funzioni |
| `StepsSection` | Come funziona, in tre passi |
| `PricingSection` | Piano a unità con stima mensile |
| `FaqSection` | Domande frequenti |
| `SignupSection` | Form di iscrizione alla prova gratuita |
| `SiteFooter` | Footer |

## Sviluppo

Richiede Node.js e [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # build di produzione
pnpm preview    # anteprima della build
```

## Da completare prima della pubblicazione

- **Form di iscrizione:** l'invio usa Netlify Forms (`app/components/SignupSection.vue` + form di rilevamento in `public/forms.html`). Funziona solo dopo il deploy su Netlify: le richieste compaiono in Netlify > Forms ("registrazione"). Resta da configurare la notifica email e il flusso di attivazione della prova.
- **Contenuti:** nome, prezzi, claim e funzioni sono segnaposto da confermare.
- **Pubblico:** `PRODUCT.md` indica studi con collaboratori, mentre i testi parlano a un amministratore singolo.
- **Testimonianze:** non ci sono, volutamente; non vanno inventate.

## Design

Il sistema visivo è descritto in [DESIGN.md](DESIGN.md): blu acciaio ("Cielo") con un solo accento ambra ("Miele"), titoli in grotesque pesante, cifre tabulari, raggi di 8px e 16px. I token di colore sono in `app/assets/css/main.css` (la scala `petrol-*` corrisponde ai colori "Cielo").

## Struttura

```
app/
  app.vue             composizione della pagina
  app.config.ts       colori di Nuxt UI (primary: petrol)
  assets/css/main.css tema, font e colori
  components/         sezioni della landing
PRODUCT.md            contesto di prodotto
DESIGN.md             sistema visivo
```
