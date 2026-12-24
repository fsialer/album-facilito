import './globals.css';
import { Footer } from '@/app/components/footer';

export const viewport = {
  title: "Cody's Albums",
  description: 'Browse Cody’s sticker albums and complete the collection.',
};

export const metadata = {
  title: {
    template: '%s — Albumcito Facilito',
    default: "Cody's Sticker Album Collection",
  },
  metadataBase: new URL('http://localhost:3000'),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light">
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
