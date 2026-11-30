import { Button, IconButton, Row, SortableList, Stack, TreeRow } from '../src';

export const card = { group: 'Superfici e liste', height: 760, subtitle: 'Albero da ordinare: moduli, sottomoduli, contenuti; maniglia e spostamento a pulsanti' };

const noop = () => {};

type Item = { id: number; title: string; meta: string; published: boolean; locked?: boolean; children?: Item[]; expanded?: boolean };

const library: Item[] = [
  { id: 1, title: 'Benvenuti', meta: '2 contenuti', published: true, expanded: false },
  {
    id: 2,
    title: 'Esercizi',
    meta: '2 sottomoduli',
    published: true,
    locked: true,
    expanded: true,
    children: [
      {
        id: 21,
        title: 'Respirazione',
        meta: '2 contenuti',
        published: true,
        expanded: true,
        children: [
          { id: 211, title: 'Respirazione supina', meta: '1 min 40 s', published: true },
          { id: 212, title: 'Respirazione diaframmatica in piedi con le mani sui fianchi', meta: 'Video in preparazione', published: false },
        ],
      },
      { id: 22, title: 'Mobilità del bacino', meta: 'Vuoto', published: false, expanded: false },
    ],
  },
];

function Branch({ items, level }: { items: Item[]; level: 0 | 1 | 2 }) {
  return (
    <SortableList items={items} keyOf={(item) => item.id} onMove={noop} label={level === 0 ? 'Moduli' : undefined}>
      {(item, handle) => (
        <>
          <TreeRow
            title={item.title}
            meta={item.meta}
            published={item.published}
            locked={item.locked}
            level={level}
            expanded={level < 2 ? item.expanded : undefined}
            onToggle={noop}
            onOpen={noop}
            actions={level < 2 ? <IconButton variant="ghost" icon="plus" label={`Aggiungi in «${item.title}»`} /> : null}
            handle={handle(`Sposta «${item.title}»`)}
          />
          {item.children && item.expanded ? <Branch items={item.children} level={(level + 1) as 1 | 2} /> : null}
        </>
      )}
    </SortableList>
  );
}

export default function Example() {
  return (
    <Stack>
      <Branch items={library} level={0} />
      {/* For whoever cannot drag: the same move, one place at a time, in the item's panel. */}
      <Row>
        <Button size="small" variant="secondary" icon="arrow-up">Sposta su</Button>
        <Button size="small" variant="secondary" icon="arrow-down">Sposta giù</Button>
      </Row>
    </Stack>
  );
}
