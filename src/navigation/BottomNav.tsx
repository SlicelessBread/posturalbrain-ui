import { Dot } from '../actions/Dot';
import { cx } from '../cx';
import { fraction } from '../fraction';
import { renderIcon } from '../Icon';
import { selectionVars } from '../selection';
import type { IconInput, LinkAs, StyleWithVars } from '../types';

export type BottomNavItem = {
  href: string;
  label: string;
  icon: IconInput;
  current?: boolean;
  /** Work going on in that section, from 0 to 1 (an upload): a thin bar under the icon. Say it in `note` too. */
  progress?: number;
  /** Something went wrong there and waits to be seen: a dot on the icon. Say it in `note` too. */
  alert?: boolean;
  /** Read after the label by assistive technology only ("caricamento al 42%"): the label stays one word. */
  note?: string;
};

type BottomNavProps = {
  /** Three to five destinations. */
  items: BottomNavItem[];
  /** Name of the navigation for assistive technology. */
  label?: string;
  /** The component that draws each link, for example Next's `Link`. */
  linkAs?: LinkAs;
  className?: string;
};

/** The sections of an app, always within reach of the thumb. */
export function BottomNav({ items, label = 'Sezioni', linkAs: Link = 'a', className }: BottomNavProps) {
  return (
    <nav className={cx('pb-bottomnav', className)} aria-label={label} style={selectionVars(items.findIndex((item) => item.current), items.length)}>
      {items.map((item, index) => (
        <Link key={index} href={item.href} aria-current={item.current ? 'page' : undefined}>
          {renderIcon(item.icon)}
          <span>{item.label}</span>
          {item.note ? <span className="pb-sr-only">{`, ${item.note}`}</span> : null}
          {item.progress === undefined ? null : (
            <i className="pb-bottomnav__progress" aria-hidden="true" style={{ '--value': fraction(item.progress, 1) } as StyleWithVars}>
              <i />
            </i>
          )}
          {item.alert ? <Dot /> : null}
        </Link>
      ))}
    </nav>
  );
}
