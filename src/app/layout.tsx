import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { ToasterProvider } from '@/components/toaster-provider';

export const metadata: Metadata = {
  title: 'Ali Abdullah - Senior AI Engineer & Software Architect',
  description: '7+ years of expertise in AI and Software Engineering. Specializing in machine learning, computer vision, and generative AI solutions that transform businesses.',
  keywords: 'AI Engineer, Software Architect, Machine Learning, Computer Vision, Generative AI, Python, PyTorch, TensorFlow, Next.js',
  authors: [{ name: 'Ali Abdullah' }],
  openGraph: {
    title: 'Ali Abdullah - Senior AI Engineer & Software Architect',
    description: '7+ years of expertise in AI and Software Engineering. Building cutting-edge intelligent systems.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased min-h-screen flex flex-col')} suppressHydrationWarning>
        {children}
        <ToasterProvider />
      </body>
    </html>
  );
}
