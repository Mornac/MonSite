import './globals.css';
import type {ReactNode} from 'react';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import {AuthProvider} from '@/lib/context/AuthContext';
import ScrollToTopButton from '@/components/uiStyled/scrollToTopButton';
import VisitTracker from '@/components/analytics/VisitTracker';

export const metadata = {
  title: 'Zafira Vestiaire Solidaire',
  description: "Redonner confiance par l'image",
};

interface LayoutProps {
  children: ReactNode;
}

export default function RootLayout({children}: LayoutProps) {
  return (
    <html lang="fr">
      <body className="bg-bg-alt text-text antialiased">
        <VisitTracker />
        <AuthProvider>
          <Navbar />
          <main className="min-h-[calc(100vh-100px)]">{children}</main>
          <Footer />
          <ScrollToTopButton />
        </AuthProvider>
      </body>
    </html>
  );
}
