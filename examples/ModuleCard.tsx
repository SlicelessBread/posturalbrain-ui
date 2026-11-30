import { Grid2, ModuleCard, Stack } from '../src';

export const card = { group: 'Video e file', height: 520, subtitle: 'Modulo libero, riservato, titolo lungo, anteprima senza collegamento' };

export default function Example() {
  return (
    <Stack>
      <Grid2>
        <ModuleCard href="#" title="Benvenuti" subtitle="Da dove cominciare" />
        <ModuleCard href="#" title="Esercizi" subtitle="Quelli del tuo percorso" locked />
      </Grid2>
      <ModuleCard title="Mobilità del bacino e della colonna lombare per chi lavora seduto" subtitle="Anteprima nel pannello del modulo" />
    </Stack>
  );
}
