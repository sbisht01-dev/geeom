import '../CSS/global.css';
import ClientLayout from './ClientLayout';

export const metadata = {
  title: 'GEEOM Securities | Expert Financial Planning',
  description:
    'Trusted financial guidance for Mutual Funds, Pre-IPO shares, and Wealth Management in Jharkhand.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://geeom-securities.firebaseapp.com" />
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
