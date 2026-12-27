import type { Metadata } from 'next';
import { IBM_Plex_Sans, Inter, JetBrains_Mono, Nunito, Source_Sans_3 } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { Navbar } from '@/components/Navbar/Navbar';
import { Footer } from '@/components/Footer/Footer';
import { AccessibilityWidget } from '@/components/AccessibilityWidget/AccessibilityWidget';
import { WelcomeQuizModal } from '@/components/WelcomeQuizModal/WelcomeQuizModal';
import { PreferencesProvider } from '@/modules/preferences';
import { ThemeStyles } from '@/modules/theme';
import '@/styles/globals.scss';
import text from '@/content/ui/site.json';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

// Fontes de temas de curso, listadas em THEME_FONT_VARIABLES. Sem
// pre-carregamento: so sao baixadas quando o tema ativo as usa.
const nunito = Nunito({
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-nunito',
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  preload: false,
  variable: '--font-ibm-plex-sans',
});

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-source-sans',
});

export const metadata: Metadata = {
  title: text.metadata.title,
  description: text.metadata.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      data-theme="light"
      className={`${inter.variable} ${jetbrainsMono.variable} ${nunito.variable} ${ibmPlexSans.variable} ${sourceSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeStyles />
      </head>
      <body suppressHydrationWarning>
        <a href="#main-content" className="skipLink">
          {text.skipLink}
        </a>
        <PreferencesProvider>
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <AccessibilityWidget />
          <WelcomeQuizModal />
          <Analytics />
        </PreferencesProvider>
      </body>
    </html>
  );
}
