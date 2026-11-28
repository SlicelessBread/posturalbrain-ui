La barra in basso porta alle sezioni principali dell'app con un tocco del pollice.

**Quando usarla.** In ogni app, sempre visibile in fondo allo schermo, con tre voci e mai più di cinque. Ogni voce ha un'icona e una parola. La voce della sezione corrente porta `aria-current="page"`.

**Quando no.** Non metterci azioni (aggiungere, salvare): solo destinazioni. Dentro un foglio o una schermata di dettaglio la barra resta dov'è, non si sostituisce.

**Cosa fornisce chi lo usa.**
- Un `nav` con classe `pb-bottomnav` e `aria-label`.
- Un link per sezione, con icona a 24 px e l'etichetta dentro uno `span`: una parola sola.
- Facoltativo, su una voce: un lavoro in corso in quella sezione (un caricamento) come barretta sottile sotto l'icona (`progress`, da 0 a 1), o qualcosa andato storto che aspetta di essere visto come pallino sull'icona (`alert`). L'etichetta resta una parola: quello che la barretta o il pallino dicono va anche in `note`, che si sente con il lettore dello schermo e non si vede («Nuovo, caricamento al 42%»). Nel markup, dopo l'etichetta: `<i class="pb-bottomnav__progress" aria-hidden="true" style="--value: 0.42"><i></i></i>` per la barretta, uno `span` `pb-dot` per il pallino, uno `span` `pb-sr-only` per la nota.
- Lo spazio in fondo alla pagina perché l'ultimo contenuto non resti sotto la barra: `padding-bottom: calc(var(--nav-h) + env(safe-area-inset-bottom))` sul contenitore che scorre.

La barra è fissa in fondo, rispetta l'area sicura del telefono ed è uno dei pochi elementi con sfocatura vera. La pastiglia dietro l'icona attiva scivola da una voce all'altra: per questo la barra deve restare la stessa da una pagina all'altra (in Next, nel `layout`), con `--pb-count` e `--pb-index` sul contenitore, che il componente `BottomNav` mette da sé.
