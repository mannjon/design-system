'use client';

/* Design system showcase: a simple list with a sidebar for navigation.
   One section per component, each component in use with its sandbox
   defaults. All styling comes from the design system (tokens in
   design-system/design-system.css, layout in app/showcase.css). */

import { useEffect, useState, type ReactNode } from 'react';
import {
  Accordion,
  Tabs,
  Buttons,
  Card,
  Input,
  Switch,
  Checkbox,
  Badges,
  Table,
  Alert,
} from '../design-system/components';

const THEME_STORAGE_KEY = 'design-system-theme';

const sections: { id: string; name: string; component: ReactNode }[] = [
  { id: 'accordion', name: 'Accordion', component: <Accordion /> },
  { id: 'tabs', name: 'Tabs', component: <Tabs /> },
  { id: 'buttons', name: 'Buttons', component: <Buttons /> },
  { id: 'card', name: 'Card', component: <Card /> },
  { id: 'input', name: 'Input', component: <Input /> },
  { id: 'switch', name: 'Switch', component: <Switch /> },
  { id: 'checkbox', name: 'Checkbox', component: <Checkbox /> },
  { id: 'badges', name: 'Badges', component: <Badges /> },
  { id: 'table', name: 'Table', component: <Table /> },
  { id: 'alert', name: 'Alert', component: <Alert /> },
];

export default function Page() {
  /* Dark is the default. Light changes only the --bg base (see
     app/showcase.css); the choice persists in localStorage. */
  const [lightTheme, setLightTheme] = useState(false);
  const [activeId, setActiveId] = useState(sections[0].id);

  useEffect(() => {
    const light = window.localStorage.getItem(THEME_STORAGE_KEY) === 'light';
    setLightTheme(light);
    document.documentElement.dataset.theme = light ? 'light' : 'dark';

    const hashId = window.location.hash.slice(1);
    if (sections.some((section) => section.id === hashId)) {
      setActiveId(hashId);
    }
  }, []);

  const handleThemeChange = (light: boolean) => {
    setLightTheme(light);
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
    window.localStorage.setItem(THEME_STORAGE_KEY, light ? 'light' : 'dark');
  };

  return (
    <div className="showcase">
      <aside className="showcase-sidebar">
        <h1>Design System</h1>
        <nav aria-label="Components">
          <ul className="showcase-nav">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={activeId === section.id ? 'is-active' : undefined}
                  aria-current={activeId === section.id ? 'true' : undefined}
                  onClick={() => setActiveId(section.id)}
                >
                  {section.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="showcase-theme">
          <Switch
            ariaLabel="Light theme"
            label="Light theme"
            checked={lightTheme}
            onChange={handleThemeChange}
            help={null}
          />
        </div>
      </aside>

      <main className="showcase-main">
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="showcase-section">
            <h2>{section.name}</h2>
            {section.component}
          </section>
        ))}
      </main>
    </div>
  );
}
