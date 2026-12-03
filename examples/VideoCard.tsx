import { Grid2, Stack, VideoCard } from '../src';

export const card = { group: 'Video e file', height: 720, subtitle: 'In griglia, in riga con i separatori, preferito, già guardato, titolo lungo, riservato' };

export default function Example() {
  return (
    <Stack>
      <Grid2>
        <VideoCard href="#" title="Mobilità dell'anca al risveglio" meta="Anche · 12 novembre" duration="4:32" favourite />
        <VideoCard href="#" title="Respirazione e decompressione lombare" meta="Schiena · 3 novembre" duration="12:05" favourite={false} />
      </Grid2>
      <Stack divided>
        <VideoCard
          row
          href="#"
          title="Sequenza completa di attivazione del core e dei glutei per chi sta molte ore seduto"
          meta="Core · assegnato il 20 ottobre"
          duration="1:08:40"
          favourite={false}
          watched
        />
        <VideoCard row locked href="#" title="Allungamento dei flessori in quadrupedia" meta="Esercizi › Mobilità" duration="3:10" />
        <VideoCard row href="#" title="Respirazione supina con le mani sulle coste" meta="Respirazione" duration="6:20" favourite watched />
      </Stack>
    </Stack>
  );
}
