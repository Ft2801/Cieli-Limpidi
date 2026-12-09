# Cieli Limpidi - Gruppo astrofili abruzzesi

Benvenuti nel repository del sito ufficiale di **Cieli Limpidi**, un'associazione di astrofili abruzzesi dedicata alla divulgazione astronomica, all'osservazione del cielo profondo e all'astrofotografia.

Sito live: https://ft2801.github.io/Cieli-Limpidi/

## Il progetto

Questo sito web funge da hub per la community e offre:

- **Galleria fotografica**: una raccolta delle migliori immagini catturate dai nostri membri (nebulose, galassie, Via Lattea, oggetti del Sistema solare, disegni al carboncino).
- **Software TStar**: una pagina dedicata al software di elaborazione immagini sviluppato da Fabio Tempera.
- **Tutorial**: guide e risorse per l'astrofotografia, inclusa la guida al post processing scaricabile in PDF.
- **Storia**: le origini e la missione del gruppo.

## Tecnologie

Il sito è sviluppato con tecnologie web standard, moderne e leggere:

- **HTML5 e CSS3**: layout responsivo, design tokens in OKLCH, Flexbox e Grid, transizioni CSS.
- **JavaScript (vanilla)**: gestione interattiva di header, footer, lightbox, filtri galleria e navigazione SPA con fallback graceful.
- **Lenis 1.3.x** (caricato da jsDelivr): smooth scrolling con configurazione `duration: 1.2` ed easing esponenziale.
- **DM Sans** (Google Fonts): unica famiglia tipografica per titoli e corpo testo, con pesi 300, 400, 500, 600, 700 e `font-optical-sizing: auto`.
- **Canvas API**: elemento statico di sfondo riservato a future animazioni (campo stellare).
- **Nessun framework pesante**: nessuna dipendenza da React, Vue, Angular o altre librerie di runtime; nessun GSAP, nessun jQuery.

## Struttura del progetto

```
Cieli-Limpidi/
├── 404.html                  # Pagina di errore personalizzata
├── index.html                # Homepage
├── favicon.png
├── robots.txt
├── site.webmanifest
├── sitemap.xml
├── sw.js                     # Service worker vuoto (prevenzione 404)
├── LICENSE
├── README.md                 # Questo file
├── assets/
│   ├── css/
│   │   └── style.css         # Foglio di stile unico con design tokens
│   ├── js/
│   │   ├── gallery-images.js # Array delle immagini disponibili per il carosello hero
│   │   ├── layout.js         # Rendering header, footer, menu mobile, link attivo
│   │   └── main.js           # Lenis, preloader, carousel, IntersectionObserver, SPA
│   ├── docs/                 # Documentazione PDF (es. Post_Processing.pdf)
│   └── images/               # Immagini della galleria, loghi, anteprime WebP
└── pages/
    ├── storia.html           # Storia e missione del gruppo
    ├── gallery.html          # Galleria fotografica con filtri per categoria
    ├── software.html         # Pagina del software TStar
    └── tutorials.html        # Tutorial e risorse
```

Le cartelle `assets/docs/` e `assets/images/` contengono i file binari del progetto (PDF e immagini) e non sono incluse in alcuni pacchetti di distribuzione per ridurne le dimensioni; vanno ripristinate dall'originale per il funzionamento completo del sito.

## Caratteristiche di design

- **Dark mode committed**: sfondo nero con accento ambra (OKLCH) usato con parsimonia secondo la regola 60-30-10.
- **Tipografia fluida**: titoli con `clamp()`, corpo testo a 1rem, `text-wrap: balance` sui titoli.
- **Card con raggio 10px**: tutte le card (`.card`, `.feature-card`, `.cta-box`) usano il token `--radius-md: 10px`.
- **Preloader leggero**: 1 secondo minimo (0.5s visibile + 0.5s fade) su ogni pagina.
- **Menu mobile full-screen**: takeover con voci animate in stagger.
- **Accessibilità**: skip link, focus ring `:focus-visible`, attributi ARIA su menu e pulsanti, target touch minimi 44x44px.
- **Lenis per lo smooth scrolling**: integrato con la navigazione hash per uno scroll-to-section fluido.
- **Navigazione SPA**: fetch delle pagine interne con fade transition e fallback a navigazione classica su `file://` o in caso di errore.
- **Sentence case**: tutte le intestazioni, etichette e voci di menu rispettano la maiuscola solo sulla prima parola e sui nomi propri.

## Licenza

Questo progetto è distribuito sotto licenza **MIT**.
Copyright © 2026 **Fabio Tempera**.

Vedi il file [LICENSE](LICENSE) per maggiori dettagli.
