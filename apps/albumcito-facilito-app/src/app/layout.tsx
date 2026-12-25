import './globals.css';
import { Footer } from '@/app/components/footer';
import { AuthProvider } from '@/app/components/auth-provider';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const viewport = {
  title: "Cody's Albums",
  description: 'Browse Cody’s sticker albums and complete the collection.',
};

export const metadata = {
  title: {
    template: '%s — Albumcito Facilito',
    default: "Cody's Sticker Album Collection",
  },
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AuthProvider>
          {children}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
