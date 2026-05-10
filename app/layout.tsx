import type React from "react"
import type { Metadata } from "next"
import { Outfit, Syne } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { AuthProvider } from "@/contexts/auth-context"
import "./globals.css"

const bodyFont = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
})

const displayFont = Syne({
  subsets: ["latin"],
  variable: "--font-display",
})

export const metadata: Metadata = {
  title: "SkillSpark AI | Premium Technology Training Company",
  description:
    "A premium enterprise-style technology training website for cybersecurity, artificial intelligence, DevOps, ethical hacking, and web development programs.",
  generator: "Codex",
  icons: {
    icon: [
      {
        url: "/favicon_io/favicon-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicon_io/favicon-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/docgen-ai-logo.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/favicon_io/apple-touch-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${displayFont.variable} font-sans antialiased`}>
        <AuthProvider>{children}</AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
