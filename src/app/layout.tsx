import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import './globals.css';
import { SiteProvider } from '@/components/site/SiteProvider';
import SmoothScroll from '@/components/layout/SmoothScroll';
import Loader from '@/components/layout/Loader';
import Header from '@/components/layout/Header';
import MenuOverlay from '@/components/layout/MenuOverlay';
import Footer from '@/components/layout/Footer';
import Cursor from '@/components/layout/Cursor';
import { SITE } from '@/data/site';

const sans = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://designinfinity.co.in'),
  title: { default: 'Design Infinity — Interior studio, Chennai', template: '%s — Design Infinity' },
  description: SITE.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <SiteProvider>
          <SmoothScroll />
          <Loader />
          <Header />
          <MenuOverlay />
          <main>{children}</main>
          <Footer />
          <Cursor />
        </SiteProvider>
      </body>
    </html>
  );
}
