import type {Metadata} from 'next';
import { Plus_Jakarta_Sans, Cormorant_Garamond } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Thoughts that move you forward - Mindful Reflections',
  description: 'Curated reflections and insights to bring clarity, peace, and perspective in 3D Motion.',
  openGraph: {
    title: 'Thoughts that move you forward',
    description: 'Curated reflections and insights to bring clarity, peace, and perspective.',
    type: 'website',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${cormorantGaramond.variable}`}>
      <body className="font-sans antialiased bg-[#f4eef3] text-slate-800 overflow-x-hidden selection:bg-rose-200 selection:text-rose-900" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
