import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { TooltipProvider } from "@/components/ui/tooltip"
import { irishGrover } from "@/lib/fonts"

export const metadata: Metadata = {
  title: "Foxnose Brewing",
  description: "Craft beer, rooted in Cream Island, Sweden.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`dark ${GeistSans.variable} ${GeistMono.variable} ${irishGrover.variable}`}
    >
      <body className="antialiased">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  )
}
