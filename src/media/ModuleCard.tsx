import type { ReactNode } from 'react';
import { cx } from '../cx';
import { fraction } from '../fraction';
import { Icon } from '../Icon';
import { LinkOr } from '../LinkOr';
import type { LinkAs, StyleWithVars } from '../types';

type ModuleCardProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  /** The module's picture, 16:9, usually an `<img alt="">`: the title already names it. Without it, a plain ground. */
  image?: ReactNode;
  /** Open only to some people: a lock on the picture, named by `lockedLabel`. */
  locked?: boolean;
  lockedLabel?: string;
  /** How far this person is through the module: a thin line and the words that say it ("3 di 12 guardati"). */
  progress?: { value: number; max: number; label: ReactNode };
  /** Where the module opens. Without it the card is a picture of the module (a preview). */
  href?: string;
  as?: LinkAs;
  className?: string;
};

/** A module of a library: its picture, its title and what it is about. */
export function ModuleCard({ title, subtitle, image, locked, lockedLabel = 'Riservato', progress, href, as, className }: ModuleCardProps) {
  return (
    <LinkOr className={cx('pb-module-card', className)} href={href} as={as}>
      <span className="pb-module-card__media">
        {image ?? <Icon name="film" size="lg" />}
        {locked ? (
          <span className="pb-module-card__lock">
            <Icon name="lock" size="sm" />
            <span className="pb-sr-only">{lockedLabel}</span>
          </span>
        ) : null}
      </span>
      <span className="pb-module-card__body">
        <strong className="pb-module-card__title text-body-strong">{title}</strong>
        {subtitle ? <span className="pb-module-card__subtitle text-label">{subtitle}</span> : null}
        {progress ? (
          <span className="pb-module-card__progress text-caption">
            <span className="pb-progress pb-progress--thin" style={{ '--value': fraction(progress.value, progress.max) } as StyleWithVars} aria-hidden="true">
              <span />
            </span>
            {progress.label}
          </span>
        ) : null}
      </span>
    </LinkOr>
  );
}
