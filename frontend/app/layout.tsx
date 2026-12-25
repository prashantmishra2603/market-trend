import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Market Trends AI - Test Before You Launch',
  description: 'AI-powered Indian consumer research and market simulation platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
