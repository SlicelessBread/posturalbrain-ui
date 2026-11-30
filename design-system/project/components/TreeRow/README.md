L'albero da ordinare è un elenco di voci che chi lo usa mette in ordine a mano, e che possono contenerne altre: i moduli di una libreria, i loro sottomoduli, i contenuti.

**Quando usarlo.** Quando l'ordine è una scelta di chi lo usa e conta per chi guarda (l'ordine delle lezioni), e ogni voce ha uno stato da vedere a colpo d'occhio (pubblicata o no). Per un elenco che si ordina da solo (per nome, per data) usa la lista con le righe (`pb-list`, `ListRow`).

**Come è fatto.**
- `SortableList` disegna l'elenco (`pb-sortable`): un riquadro solo, con le voci separate da un filo. Un elenco dentro una voce fa parte dello stesso riquadro.
- `TreeRow` disegna una voce (`pb-tree-row`): la freccia che apre e chiude ciò che contiene, il titolo, sotto lo stato a parole con il pallino (`pb-tree-row__state`, verde se pubblicata) e i fatti separati da « · ». Poi i pulsanti della voce, come `[+]` per aggiungere dentro, e la maniglia (`pb-sortable__handle`).
- Il lucchetto dopo il titolo dice che la voce si apre solo a qualcuno.
- Il rientro segue il livello: 0 un modulo, 1 dentro, 2 dentro ancora.

**Spostare.** Si tiene la maniglia e si trascina: la voce segue il dito, le altre le fanno posto, e lasciandola l'ordine cambia. Con la tastiera le frecce su e giù la spostano di un posto. Chi non riesce a trascinare trova «Sposta su» e «Sposta giù» nel pannello della voce. Mentre una ricerca restringe l'elenco l'ordine non si cambia: le maniglie spariscono.

**Movimento.** La voce trascinata segue la mano anche con meno movimento; le altre si spostano con una transizione solo se il telefono non chiede meno movimento.

Tocco sul titolo: apre la voce per cambiarla. Il titolo non si tronca: se è lungo va a capo.
