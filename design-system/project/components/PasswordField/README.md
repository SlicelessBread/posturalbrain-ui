Il campo password raccoglie una password e la tiene nascosta mentre si scrive; l'occhio la mostra.

**Quando usarlo.** Ovunque si scriva una password: all'ingresso, quando se ne sceglie una nuova, quando la si cambia. Vedere ciò che si scrive evita gli errori sul telefono, dove i tasti sono piccoli.

**Quando no.** Per una password che l'app ha creato e mostra una volta sola usa un testo normale da copiare: lì non c'è niente da scrivere.

**Cosa fornisce chi lo usa.**
- Un `label` `pb-field` con l'etichetta che dice quale password è («Password attuale», «Password nuova»).
- Un `pb-input-group` con l'`input` (`type="password"`, che diventa `text` mentre è mostrata) e, alla fine, un pulsante a icona con l'occhio.
- Il pulsante ha un nome fisso («Mostra la password») e `aria-pressed`: è lo stato premuto a dire se la password si vede. L'icona passa dall'occhio all'occhio barrato.
- `autocomplete`: `current-password` all'ingresso, `new-password` dove se ne sceglie una.
- Aiuto ed errore come nel campo di testo.

Anche mostrata resta una password: la tastiera non la corregge e non mette la maiuscola all'inizio. Premere l'occhio non toglie il fuoco dal campo, così sul telefono la tastiera resta aperta.

Se il modulo viene inviato mentre la password si vede, il campo torna nascosto prima dell'invio: il browser non la
conserva tra i testi già scritti e il gestore delle password la riconosce.
