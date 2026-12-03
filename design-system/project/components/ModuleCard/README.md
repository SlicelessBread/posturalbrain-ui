La scheda del modulo è un modulo di una libreria di video: la sua immagine 16:9, il titolo e una riga su che cosa contiene.

**Quando usarla.** Per l'elenco dei moduli che chi guarda apre per arrivare ai video, di solito due per riga (`pb-grid-2`) o una sotto l'altra. Per un singolo video usa la scheda video, che ha la durata e il preferito.

**Cosa fornisce chi la usa.**
- L'immagine del modulo, un `<img alt="">` ritagliato a 16:9: il titolo la nomina già. Senza immagine resta un fondo scuro con l'icona del video.
- `pb-module-card__title`: il titolo per intero, che va a capo e non si tronca.
- `pb-module-card__subtitle`: una riga facoltativa su che cosa contiene.
- `pb-module-card__progress`: quanto del modulo questa persona ha già guardato. Una linea sottile e le parole che lo dicono («3 di 12 guardati»): la linea è solo per l'occhio, le parole valgono per tutti.
- Il lucchetto (`pb-module-card__lock`) quando il modulo si apre solo a qualcuno: si vede in alto a destra sull'immagine e si legge come «Riservato».

Con `href` tutta la scheda porta al modulo. Senza, è un'anteprima che non porta da nessuna parte, come nel pannello dove si cambia l'immagine.
