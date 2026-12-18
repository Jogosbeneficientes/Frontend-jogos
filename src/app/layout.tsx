import type { Metadata, Viewport } from 'next';
import { DM_Sans } from 'next/font/google';
import { Footer } from '@/presentation/components/layout/Footer';
import { Header } from '@/presentation/components/layout/Header';
import { ToastProvider } from '@/presentation/providers/ToastProvider';
import '@/presentation/styles/globals.css';
import '@/presentation/styles/campaign.css';
import '@/presentation/styles/modules.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Casa São Domingos Sávio | Jogos Beneficentes',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#102b55',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={dmSans.variable}>
      <body>
        <ToastProvider>
          <div className="campaign-app">
            <Header />
            <div className="campaign-content">
              <main className="campaign-main">{children}</main>
              <Footer />
            </div>
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
