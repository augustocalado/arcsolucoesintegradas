'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? '';
  const areaAdmin = pathname.startsWith('/admin');

  if (areaAdmin) {
    return <main className="admin-root">{children}</main>;
  }

  return (
    <>
      <Header />
      <main style={{ minHeight: '100vh' }}>{children}</main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
