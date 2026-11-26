import type { Metadata } from 'next';
import { Inter, Newsreader } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { CookieConsentBanner } from "@/components/site/CookieConsentBanner";
import { getCachedSiteSettings } from '@/lib/server-data';
import { AuthProvider } from '@/hooks/use-auth';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-newsreader',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getCachedSiteSettings();
  const rawTagline = settings?.branding?.tagline || 'Información independiente.';
  const description = rawTagline.replace(/de la comunidad hispana e internacional/gi, '').trim() || 'Información independiente.';
  const fixedTitle = 'El Diario de la Diáspora: Últimas Noticias';
  const siteName = 'El Diario de la Diáspora';

  return {
    metadataBase: new URL('https://www.eldiariodeladiaspora.com'),
    title: {
      default: fixedTitle,
      template: `%s | ${siteName}`,
    },
    description,
    openGraph: {
      title: fixedTitle,
      description,
      siteName,
      type: 'website',
      locale: 'es_ES',
    },
    twitter: {
      card: 'summary_large_image',
      title: fixedTitle,
      description,
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon.png', type: 'image/png' },
      ],
      apple: '/icon.png',
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning className={`${inter.variable} ${newsreader.variable}`}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5775211801944130"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <AuthProvider>
          {children}
          <Toaster />
          <CookieConsentBanner />
        </AuthProvider>
      </body>
    </html>
  );
}
