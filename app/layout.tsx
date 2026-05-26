// app/layout.tsx
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';
// Import providers
import { BasketProvider as ContextBasketProvider } from '@/context/BasketContext';
import { LanguageProvider as ContextLanguageProvider } from '@/context/LanguageContext';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Isabelle Dupont Algérie | Cosmétiques & Vernis à Ongles par MSDI',
  description: 'Découvrez les produits de beauté et vernis à ongles Isabelle Dupont en Algérie. Qualité exceptionnelle, collections Nude et One Touch.',
  keywords: 'Isabelle Dupont, MSDI Product Algérie, vernis à ongles, beauté, cosmétiques, maquillage, Algérie, One Touch, Nude',
  authors: [{ name: 'MSDI Product Algérie' }],
  publisher: 'MSDI Product Algérie',
  robots: 'index, follow',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${plusJakarta.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#F5EFEB] text-[#1E1B18] font-sans">
        <ContextLanguageProvider>
          <ContextBasketProvider>
            {children}
          </ContextBasketProvider>
        </ContextLanguageProvider>
      </body>
    </html>
  );
}
