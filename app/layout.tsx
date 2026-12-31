import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Design System',
  description: "Jonathan's design system: the 10 components, in use.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
