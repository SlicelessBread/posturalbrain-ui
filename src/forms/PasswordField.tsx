'use client';

import { useState, type ComponentProps } from 'react';
import { IconButton } from '../actions/IconButton';
import { Field, useField, type FieldProps } from './Field';

type PasswordFieldProps = FieldProps & {
  /** What the eye does, for people who do not see it. Its pressed state says whether the password shows. */
  showLabel?: string;
} & Omit<ComponentProps<'input'>, 'type'>;

/**
 * A password: hidden while it is typed, with an eye that shows it. Shown, it is still a password:
 * the keyboard does not correct it or start it with a capital. `className` goes on the field;
 * everything else on the input (give it `autoComplete`: `current-password` or `new-password`).
 */
export function PasswordField({ label, hideLabel, help, helpNumeric, error, showLabel = 'Mostra la password', className, ...rest }: PasswordFieldProps) {
  const [shown, setShown] = useState(false);
  const { shell, control } = useField({ label, hideLabel, help, helpNumeric, error }, rest);
  return (
    <Field {...shell} className={className}>
      <span className="pb-input-group">
        <input className="pb-input" type={shown ? 'text' : 'password'} autoCapitalize="none" autoCorrect="off" spellCheck={false} {...rest} {...control} />
        <IconButton
          variant="ghost"
          icon={shown ? 'eye-off' : 'eye'}
          label={showLabel}
          aria-pressed={shown}
          // The field keeps the focus (and the phone its keyboard) while the eye is pressed.
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => setShown((s) => !s)}
        />
      </span>
    </Field>
  );
}
