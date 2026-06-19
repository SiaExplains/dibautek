import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BauTEK e.V.',
  description: 'German-Iranian Technology & Engineering Association',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
