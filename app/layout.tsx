import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
export const metadata: Metadata = { title: 'ZIRO AI PATASHALA', description: 'Learn, build and launch with responsible AI education.' };
export default function RootLayout({children}: {children: ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}