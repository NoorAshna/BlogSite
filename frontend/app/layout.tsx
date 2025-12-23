import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import 'react-quill/dist/quill.snow.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'BlogSite - Share Your Stories',
    description: 'A modern blog platform for sharing your thoughts and stories with the world.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={`${inter.className} bg-background text-white min-h-screen`}>
                <Navbar />
                <main>{children}</main>
            </body>
        </html>
    );
}
