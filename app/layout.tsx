import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Barzaq - Islamic Afterlife Journey",
  description:
    "An educational interactive experience about the Islamic concept of the afterlife journey, exploring stages from Sakaratul Mawt to Final Destination.",
  keywords: ["Islam", "Barzaq", "Afterlife", "Islamic education", "Sakaratul Mawt", "Interactive learning"],
  authors: [{ name: "Barzaq Team" }],
  openGraph: {
    title: "Barzaq - Islamic Afterlife Journey",
    description: "An educational interactive experience about the Islamic concept of the afterlife journey",
    url: "https://barzaq-journey.vercel.app",
    siteName: "Barzaq",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Barzaq - Islamic Afterlife Journey",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Barzaq - Islamic Afterlife Journey",
    description: "An educational interactive experience about the Islamic concept of the afterlife journey",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
    other: [
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
