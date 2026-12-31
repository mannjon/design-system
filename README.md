# Design System

Jonathan's design system, ported from the Component Sandbox
(`ts-spaces/component-sandbox/index.html`) — the sandbox file is the source
of truth for tokens, classes, and component behavior.

- `design-system/design-system.css` — the tokens, the 3px top light, and
  all 10 components' CSS, extracted verbatim from the sandbox. This is the
  only stylesheet; `app/globals.css` imports it and adds nothing.
- `design-system/components.tsx` — React components for the 10 components
  (Accordion, Tabs, Buttons, Card, Input, Switch, Checkbox, Badges, Table,
  Alert) using those exact classes, with sandbox-matching behavior and
  default content.
- `app/` — the showcase site (Next.js static export for GitHub Pages).
  Anything not styled using this design system is a failure.

Tokens: `--bg #1a1a1a` (90% black), `--panel #212121`, `--surface #3a3a3a`,
`--surface-65 #595959`, `--surface-deep #2b2b2b`, `--line #4a4a4a`,
`--turq #00ead6`, `--turq-glow rgba(0,234,214,.55)`, `--active #ff4d0d`,
`--active-glow rgba(255,77,13,.5)`, `--text #f4f4f4`, `--muted #a9a9a9`,
`--radius 5px`, system font stacks. The 3px top light: turquoise pulsing
at rest, solid turquoise on hover/focus, red-orange when active.
