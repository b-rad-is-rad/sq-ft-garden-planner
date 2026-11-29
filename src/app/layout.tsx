import type { Metadata } from "next";
import { Fraunces, Work_Sans, IBM_Plex_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Bed & Row — Square Foot Garden Planner",
  description: "Plan, plant, and track a square foot garden bed by bed.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${workSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TooltipProvider>
          <header className="print:hidden border-b border-border/70 bg-card/60 backdrop-blur-sm sticky top-0 z-20">
            <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between gap-6">
              <Link href="/" className="flex items-baseline gap-2 group">
                <span className="font-heading text-2xl font-semibold tracking-tight text-primary">
                  Bed &amp; Row
                </span>
                <span className="hidden sm:inline text-xs font-mono uppercase tracking-widest text-muted-foreground">
                  sq ft garden planner
                </span>
              </Link>
              <nav className="flex items-center gap-1 text-sm font-medium">
                <NavLink href="/">Garden</NavLink>
                <NavLink href="/summary">Plant List</NavLink>
                <NavLink href="/schedule">Schedule</NavLink>
                <Button
                  size="icon"
                  variant="outline"
                  className="ml-1"
                  render={<Link href="/print" aria-label="Print garden plan" />}
                >
                  <Printer className="size-4" />
                </Button>
              </nav>
            </div>
          </header>
          <main className="flex-1 mx-auto w-full max-w-6xl px-6 py-8 print:p-0 print:max-w-none">
            {children}
          </main>
          <footer className="print:hidden border-t border-border/70 py-4">
            <p className="mx-auto max-w-6xl px-6 text-xs font-mono text-muted-foreground">
              Spacing based on the Square Foot Gardening method.
            </p>
          </footer>
        </TooltipProvider>
      </body>
    </html>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="px-3 py-2 rounded-md text-foreground/80 hover:text-foreground hover:bg-secondary transition-colors"
    >
      {children}
    </Link>
  );
}
