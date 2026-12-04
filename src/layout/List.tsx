import type { ComponentProps } from 'react';
import { cx } from '../cx';

type ListProps = {
  as?: 'ul' | 'div';
  /** No panel: the rows line up with what is around them, divided by a stronger line. Made for `ListRow`s. */
  plain?: boolean;
} & ComponentProps<'ul'>;

/** A glass panel that separates its rows with hairlines; `plain` keeps the rows and drops the panel. */
export function List({ as = 'ul', plain, className, ...rest }: ListProps) {
  const classes = cx('pb-list', plain && 'pb-list--plain', className);
  // Two branches: a ref typed for <ul> cannot be given to a <div> without saying so.
  if (as === 'div') return <div className={classes} {...(rest as ComponentProps<'div'>)} />;
  return <ul className={classes} {...rest} />;
}
