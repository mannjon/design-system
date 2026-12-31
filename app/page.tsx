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

export default function Page() {
  return (
    <main>
      <section>
        <h2>Accordion</h2>
        <Accordion />
      </section>
      <section>
        <h2>Tabs</h2>
        <Tabs />
      </section>
      <section>
        <h2>Buttons</h2>
        <Buttons />
      </section>
      <section>
        <h2>Card</h2>
        <Card />
      </section>
      <section>
        <h2>Input</h2>
        <Input />
      </section>
      <section>
        <h2>Switch</h2>
        <Switch />
      </section>
      <section>
        <h2>Checkbox</h2>
        <Checkbox />
      </section>
      <section>
        <h2>Badges</h2>
        <Badges />
      </section>
      <section>
        <h2>Table</h2>
        <Table />
      </section>
      <section>
        <h2>Alert</h2>
        <Alert />
      </section>
    </main>
  );
}
