import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VINBID - Car Auction Platform',
  description: 'Buy and bid on quality vehicles from trusted auctions',
  keywords: ['car auction', 'vehicle bidding', 'buy cars', 'auto auction'],
  openGraph: {
    title: 'VINBID - Car Auction Platform',
    description: 'Buy and bid on quality vehicles from trusted auctions',
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['pl_PL', 'ru_RU', 'uk_UA'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Favicons */}
        <link rel="icon" href="/favicons/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/favicons/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicons/favicon-16x16.png" />

        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
