import { Button, Frame, IconButton, Stack, TopBar } from '../src';
import { APP_ICON } from './app-icon';

export const card = { group: 'Navigazione', height: 280, subtitle: 'Con marchio e azioni; con notifiche non lette; con l\'icona dell\'app' };

export default function Example() {
  return (
    <Stack>
      <Frame>
        <TopBar brand="PosturalBrain" mark="activity">
          <IconButton variant="ghost" icon="eye" label="Nascondi le cifre" />
          <IconButton variant="ghost" icon="bell" label="Notifiche, 2 non lette" dot />
          <IconButton variant="ghost" icon="settings" label="Impostazioni" />
        </TopBar>
      </Frame>
      <Frame>
        <TopBar brand="SociAll" mark="send">
          <Button size="small" variant="ghost" icon="log-out">Esci</Button>
        </TopBar>
      </Frame>
      <Frame>
        <TopBar brand="SociAll" markSrc={APP_ICON}>
          <IconButton variant="ghost" icon="settings" label="Impostazioni" />
        </TopBar>
      </Frame>
    </Stack>
  );
}
