import { Avatar, Badge, List, ListRow, Stack } from '../src';

export const card = { group: 'Superfici e liste', height: 620, subtitle: 'Con avatar, meta, stato; nome lungo; senza riquadro' };

export default function Example() {
  return (
    <Stack gap="loose">
      <List>
        <ListRow href="#" avatar={<Avatar>AC</Avatar>} title="Anna Colombo" meta="Semestrale · rata il 28 novembre" />
        <ListRow
          href="#"
          avatar={<Avatar>MD</Avatar>}
          title="Maria Antonietta Degli Esposti-Bianchi"
          meta="Annuale · seguita da Luca Ferri · prossima rata il 3 dicembre"
          status={<Badge tone="warn" icon="clock">In scadenza</Badge>}
        />
        <ListRow href="#" avatar={<Avatar>PR</Avatar>} title="Paolo Rinaldi" meta="Nessun percorso attivo" />
      </List>
      <List plain>
        <ListRow href="#" title="Riscaldamento" meta="2 video" />
        <ListRow href="#" title="Defaticamento" meta="2 video · 1 di 2 guardati" />
      </List>
    </Stack>
  );
}
