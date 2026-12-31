'use client';

/* The 10 design system components, ported from the Component Sandbox
   (ts-spaces/component-sandbox/index.html). Markup, class names, default
   content, and behavior match the sandbox exactly; all styling comes from
   design-system.css. Sandbox-only chrome (tool panel, canvas, instance
   headers, drag-and-drop) is not part of the design system. */

import { useId, useState, type ReactNode } from 'react';

/* ——— Accordion ——— */

export type AccordionItem = {
  title: string;
  content: ReactNode;
  open?: boolean;
};

const defaultAccordionItems: AccordionItem[] = [
  {
    title: 'What does the light mean?',
    content:
      'Pulsing turquoise means the component is resting. Hover turns it solid turquoise. When a section is open — the active state — its light goes bright red-orange.',
    open: true,
  },
  {
    title: 'Which black goes where?',
    content:
      'The page sits on 90% black. Components like this accordion sit in the 65% black family, so they lift off the background without going grey-washed.',
  },
  {
    title: 'What stays consistent?',
    content:
      'A 5px radius on everything, and a 3px light across the top of every component, in every state.',
  },
];

export function Accordion({
  items = defaultAccordionItems,
}: {
  items?: AccordionItem[];
}) {
  const [open, setOpen] = useState<boolean[]>(() =>
    items.map((item) => Boolean(item.open)),
  );

  return (
    <div className="acc">
      {items.map((item, i) => (
        <div key={i} className={open[i] ? 'acc-item open' : 'acc-item'}>
          <button
            className="acc-btn"
            type="button"
            aria-expanded={open[i]}
            onClick={() =>
              setOpen((prev) => prev.map((v, j) => (j === i ? !v : v)))
            }
          >
            {item.title}
            <span className="chev">▾</span>
          </button>
          <div className="acc-panel">{item.content}</div>
        </div>
      ))}
    </div>
  );
}

/* ——— Tabs ——— */

export type TabItem = {
  label: string;
  content: ReactNode;
};

const defaultTabs: TabItem[] = [
  {
    label: 'Overview',
    content:
      'The selected tab carries the red-orange light — that is the active state. Hover any other tab and its top edge lights solid turquoise.',
  },
  {
    label: 'Specs',
    content:
      'Border-top: 3px. Radius: 5px. Surface: 65% black family on a 90% black page.',
  },
  {
    label: 'Reviews',
    content:
      'Nothing here yet — this panel exists so the tab switch has somewhere to land.',
  },
];

export function Tabs({
  tabs = defaultTabs,
  ariaLabel = 'Demo tabs',
}: {
  tabs?: TabItem[];
  ariaLabel?: string;
}) {
  const [selected, setSelected] = useState(0);

  return (
    <>
      <div className="tabs-list" role="tablist" aria-label={ariaLabel}>
        {tabs.map((tab, i) => (
          <button
            key={i}
            className="tab-btn"
            role="tab"
            aria-selected={selected === i}
            type="button"
            onClick={() => setSelected(i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div key={i} className="tab-panel" hidden={selected !== i}>
          {tab.content}
        </div>
      ))}
    </>
  );
}

/* ——— Buttons ——— */

export function Buttons() {
  const [pressed, setPressed] = useState(false);

  return (
    <>
      <div className="btn-row">
        <button className="btn" type="button">
          Default
        </button>
        <button className="btn primary" type="button">
          Primary
        </button>
        <button
          className="btn toggle"
          type="button"
          aria-pressed={pressed}
          onClick={() => setPressed((v) => !v)}
        >
          {pressed ? 'Toggled on' : 'Toggle me'}
        </button>
      </div>
      <p
        className="help"
        style={{ color: 'var(--muted)', fontSize: '12.5px', margin: '12px 0 0' }}
      >
        Hover = turquoise. Press and hold = red-orange flash. The toggle stays
        red-orange while it is on — that is the enabled state.
      </p>
    </>
  );
}

/* ——— Card ——— */

export function Card({
  title = 'A plain card',
  copy = 'Cards get their own light too — nested inside a placed component, it still pulses at rest and answers hover the same way.',
  actionLabel = 'Card action',
}: {
  title?: string;
  copy?: ReactNode;
  actionLabel?: string;
}) {
  return (
    <div className="demo-card lit">
      <span className="light"></span>
      <h3>{title}</h3>
      <p>{copy}</p>
      <button className="btn" type="button">
        {actionLabel}
      </button>
    </div>
  );
}

/* ——— Input ——— */

export function Input({
  label = 'Component name',
  placeholder = 'e.g. Aeroscout header',
  help = 'Focus the field: the frame around this component goes solid turquoise while you are in it.',
}: {
  label?: string;
  placeholder?: string;
  help?: ReactNode;
}) {
  const id = useId();

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="text" placeholder={placeholder} autoComplete="off" />
      <p className="help">{help}</p>
    </div>
  );
}

/* ——— Switch ——— */

export function Switch({
  ariaLabel = 'Demo switch',
  defaultOn = false,
  checked,
  onChange,
  label,
  help = 'Flip it on and the track, the state label, and this frame’s light all go red-orange: enabled.',
}: {
  ariaLabel?: string;
  defaultOn?: boolean;
  /* Controlled mode: pass checked + onChange and the parent owns the state. */
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: ReactNode;
  /* Pass null to hide the help line (e.g. when the switch drives the theme). */
  help?: ReactNode;
}) {
  const [uncontrolledOn, setUncontrolledOn] = useState(defaultOn);
  const on = checked ?? uncontrolledOn;

  return (
    <>
      <div className={on ? 'switch-row on' : 'switch-row'}>
        <button
          className="switch"
          type="button"
          role="switch"
          aria-checked={on}
          aria-label={ariaLabel}
          onClick={() => {
            const next = !on;
            if (checked === undefined) setUncontrolledOn(next);
            onChange?.(next);
          }}
        >
          <span className="knob"></span>
        </button>
        {label ? (
          <span style={{ color: 'var(--text)', fontSize: '14.5px', fontWeight: 600 }}>
            {label}
          </span>
        ) : null}
        <span className="switch-state">{on ? 'ON — enabled' : 'OFF — resting'}</span>
      </div>
      {help ? (
        <p style={{ color: 'var(--muted)', fontSize: '12.5px', margin: '10px 0 0' }}>
          {help}
        </p>
      ) : null}
    </>
  );
}

/* ——— Checkbox ——— */

export type CheckboxItem = {
  label: ReactNode;
  checked?: boolean;
};

const defaultCheckboxItems: CheckboxItem[] = [
  { label: 'Turquoise on hover, red-orange when checked' },
  { label: 'This one starts checked — the active state', checked: true },
];

export function Checkbox({
  items = defaultCheckboxItems,
}: {
  items?: CheckboxItem[];
}) {
  const [checked, setChecked] = useState<boolean[]>(() =>
    items.map((item) => Boolean(item.checked)),
  );

  return (
    <>
      {items.map((item, i) => (
        <label key={i} className="check-row">
          <input
            type="checkbox"
            checked={checked[i]}
            onChange={() =>
              setChecked((prev) => prev.map((v, j) => (j === i ? !v : v)))
            }
          />
          <span className="box">✓</span> {item.label}
        </label>
      ))}
    </>
  );
}

/* ——— Badges ——— */

export type BadgeItem = {
  label: string;
  hot?: boolean;
};

const defaultBadges: BadgeItem[] = [
  { label: 'Resting' },
  { label: 'Hover me' },
  { label: 'Active', hot: true },
  { label: 'Enabled', hot: true },
];

export function Badges({ badges = defaultBadges }: { badges?: BadgeItem[] }) {
  return (
    <div className="badge-row">
      {badges.map((badge, i) => (
        <span key={i} className={badge.hot ? 'badge hot' : 'badge'}>
          {badge.label}
        </span>
      ))}
    </div>
  );
}

/* ——— Table ——— */

export type TableProps = {
  caption?: string;
  columns?: { label: string; num?: boolean }[];
  rows?: ReactNode[][];
};

const defaultColumns = [
  { label: 'State' },
  { label: 'Light' },
  { label: 'Top', num: true },
];

const defaultRows: ReactNode[][] = [
  ['Resting', 'Turquoise, pulsing', '3px'],
  ['Hover', 'Turquoise, solid', '3px'],
  ['Active', 'Red-orange, solid', '3px'],
];

export function Table({
  caption = 'Component states',
  columns = defaultColumns,
  rows = defaultRows,
}: TableProps) {
  return (
    <table className="tbl">
      <caption>{caption}</caption>
      <thead>
        <tr>
          {columns.map((column, i) => (
            <th key={i} scope="col" className={column.num ? 'num' : undefined}>
              {column.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) => (
              <td key={j} className={columns[j]?.num ? 'num' : undefined}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ——— Alert ——— */

export function Alert({
  title = 'Heads up',
  copy = 'An alert is just a surface with something to say. Same 65% black family, same 5px radius, same light on top.',
}: {
  title?: string;
  copy?: ReactNode;
}) {
  return (
    <div className="alert lit">
      <span className="light"></span>
      <strong>{title}</strong>
      <p>{copy}</p>
    </div>
  );
}
