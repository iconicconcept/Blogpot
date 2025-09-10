import Subscribe from '../../components/Subscribe';
import React from 'react'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main>
      {children}
      <Subscribe />
    </main>
  );
}