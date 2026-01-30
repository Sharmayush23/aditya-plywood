import React from "react"
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import '../styles/globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: 'Aditya Plywood - Smart Plywood Management System',
  description: 'Track every sheet of plywood from factory to customer with QR-based tracking. Real-time checkpoint tracking, dealer accountability, and complete journey visibility.',
  keywords: ['plywood tracking', 'inventory management', 'QR tracking', 'plywood management', 'B2B plywood', 'dealer management'],
  authors: [{ name: 'Aditya Plywood' }],
  openGraph: {
    title: 'Aditya Plywood - Smart Plywood Management System',
    description: 'Track every sheet of plywood from factory to customer with QR-based tracking.',
    type: 'website',
  },
  generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
