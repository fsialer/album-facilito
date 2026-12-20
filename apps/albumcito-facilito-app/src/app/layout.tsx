import type { ViewportProps } from 'next';
import './globals.css';

export const viewport: ViewportProps = {
  title: "Cody's Albums",
  description: 'Browse Cody’s sticker albums and complete the collection.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
