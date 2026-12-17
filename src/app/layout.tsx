import './globals.css';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'Staybnb | Find your place to stay',
  description: 'Discover inspiring places to stay, nearby escapes, and memorable homes for your next trip.',
  applicationName: 'Staybnb',
  themeColor: '#ffffff',
  openGraph: {
    title: 'Staybnb | Find your place to stay',
    description: 'Find a place to stay close to home or somewhere completely new.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
