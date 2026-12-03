import { Grid2, ModuleCard, Stack } from '../src';

export const card = { group: 'Video e file', height: 760, subtitle: 'Modulo libero, riservato, con la linea di quanto si è guardato, titolo lungo, anteprima senza collegamento' };

export default function Example() {
  return (
    <Stack>
      <Grid2>
        <ModuleCard href="#" title="Benvenuti" subtitle="Da dove cominciare" />
        <ModuleCard href="#" title="Esercizi" subtitle="Quelli del tuo percorso" locked />
      </Grid2>
      <Grid2>
        <ModuleCard href="#" title="Respirazione" progress={{ value: 3, max: 12, label: '3 di 12 guardati' }} />
        <ModuleCard href="#" title="Mobilità" progress={{ value: 8, max: 8, label: '8 di 8 guardati' }} />
      </Grid2>
      <ModuleCard title="Mobilità del bacino e della colonna lombare per chi lavora seduto" subtitle="Anteprima nel pannello del modulo" />
    </Stack>
  );
}
