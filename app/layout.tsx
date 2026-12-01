import type { Metadata } from 'next';
import { Orbitron, Rajdhani } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { RootProvider } from '@/components/RootProvider'; // We'll extract client logic

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  weight: ['400', '500', '700', '900'],
});

const rajdhani = Rajdhani({
  subsets: ['latin'],
  variable: '--font-rajdhani',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Pagani Zonda R - V3',
  description: 'Experience the Pagani Zonda R in a dynamic 3D scrollytelling showcase.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${rajdhani.variable} antialiased`}>
      <body className="font-rajdhani bg-pagani-black text-white selection:bg-pagani-gold selection:text-pagani-black relative">
        <CartProvider>
          <RootProvider>{children}</RootProvider>
        </CartProvider>
      </body>
    </html>
  );
}
