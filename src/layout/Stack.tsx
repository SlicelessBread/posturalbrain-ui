import type { ComponentProps } from 'react';
import { cx } from '../cx';

type StackProps = {
  gap?: 'tight' | 'loose';
  /** A hairline between one child and the next, for rows that would otherwise run together. */
  divided?: boolean;
  as?: 'div' | 'section';
} & ComponentProps<'div'>;

/** Children one under the other with the standard gap. */
export function Stack({ gap, divided, as: Tag = 'div', className, ...rest }: StackProps) {
  return <Tag className={cx('pb-stack', gap && `pb-stack--${gap}`, divided && 'pb-stack--divided', className)} {...rest} />;
}
