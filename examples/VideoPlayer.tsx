import { Grid2, Stack, VideoPlayer } from '../src';

export const card = { group: 'Video e file', height: 780, subtitle: 'Pronto con il testo sotto, in caricamento, verticale, non disponibile' };

export default function Example() {
  return (
    <Stack>
      <VideoPlayer title="Mobilità dell'anca al risveglio" meta="Anche · assegnato il 12 novembre" duration="4:32" />
      {/* The text under a video, as written: its line breaks stay. */}
      <p className="pb-text-lines">{'Da sdraiato, ginocchia piegate.\nDieci ripetizioni per lato, lente.'}</p>
      <Grid2>
        <VideoPlayer state="loading" />
        <VideoPlayer state="error" errorMessage="Il video non è più disponibile." />
      </Grid2>
      <VideoPlayer portrait duration="0:58" />
    </Stack>
  );
}
