import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Providers from "@/components/Providers"
import { ThemeProvider } from "@/components/ProvidersTheme"
import { ThemeToggleButton } from "@/components/ThemeToggleButton"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Gestion RH & Finance",
  description: "Application de gestion des ressources humaines et financières",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Providers>
            <main>{children}</main>
            <ThemeToggleButton />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  )
}