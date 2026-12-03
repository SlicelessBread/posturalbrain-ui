La scheda video presenta un esercizio: anteprima, durata, titolo e il cuore per metterlo tra i preferiti.

**Quando usarla.** Nella libreria del cliente e negli elenchi di video dello studio. In griglia (due per riga, dentro `pb-grid-2`) per sfogliare; in riga (`pb-video-card--row`) per elenchi lunghi o risultati di ricerca.

**Quando no.** Per il video che si sta guardando usa la cornice del lettore. Per un video in caricamento usa l'area di caricamento.

**Cosa fornisce chi lo usa.**
- `pb-video-card__thumb`: un link con l'anteprima come immagine di sfondo o `img`, la durata in `pb-video-card__duration` e un `aria-label` «Guarda: titolo». Senza anteprima resta la campitura `--media`.
- `pb-video-card__title`: il titolo per intero; va a capo fino a tre righe, poi si tronca con i puntini.
- `pb-video-card__meta`: la zona del corpo e la data di assegnazione.
- `pb-video-card__fav`: un pulsante a icona con `aria-pressed` e un `aria-label` fisso che nomina il video («Nei preferiti: titolo»): è lo stato premuto a dire se lo è. Il cuore pieno è il preferito.
- `locked` (`pb-video-card__play--locked`): un esercizio che questa persona non può ancora aprire. Al posto del triangolo c'è il lucchetto, la durata non compare e il link si chiama «titolo: Riservato» (`lockedLabel` cambia la parola). Il link resta: porta alla pagina che spiega come aprirlo. Come anteprima si usa l'immagine del modulo, mai un fotogramma del video, che mostrerebbe l'esercizio.
- `watched` (`pb-video-card__watched`): un video che questa persona ha già guardato. Una spunta verde in alto a destra sull'anteprima, e il link si chiama «Guarda: titolo, già guardato» (`watchedLabel` cambia le parole). Su un video riservato non compare.

In un elenco lungo le righe stanno in una pila con i separatori (`pb-stack pb-stack--divided`): una linea sottile tra un video e il successivo.
