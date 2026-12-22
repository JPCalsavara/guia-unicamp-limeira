import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { Navbar } from '@/components/Navbar/Navbar';
import { Footer } from '@/components/Footer/Footer';
import { AccessibilityWidget } from '@/components/AccessibilityWidget/AccessibilityWidget';
import { WelcomeQuizModal } from '@/components/WelcomeQuizModal/WelcomeQuizModal';
import { PreferencesProvider } from '@/modules/preferences';
import { ThemeStyles } from '@/modules/theme';
import '@/styles/globals.scss';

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

export const metadata: Metadata = {
  title: 'Guia da Faculdade de Tecnologia Unicamp | FT Limeira',
  description: 'Guia completo de orientação acadêmica, carreira e vida no campus para estudantes da Faculdade de Tecnologia da Unicamp em Limeira.',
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
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeStyles />
      </head>
      <body suppressHydrationWarning>
        <a href="#main-content" className="skipLink">
          Pular para o conteúdo principal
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
