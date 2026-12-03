import { PasswordField, Stack } from '../src';

export const card = { group: 'Moduli', height: 360, subtitle: "Vuoto, con aiuto, con errore: l'occhio mostra e nasconde ciò che si scrive" };

export default function Example() {
  return (
    <Stack>
      <PasswordField label="Password" autoComplete="current-password" />
      <PasswordField label="Password nuova" autoComplete="new-password" defaultValue="tre-parole-4821" help="Almeno 8 caratteri." />
      <PasswordField label="Ripeti la password nuova" autoComplete="new-password" defaultValue="tre-parole" error="Le due password non sono uguali." />
    </Stack>
  );
}
