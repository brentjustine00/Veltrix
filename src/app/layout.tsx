import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://veltrix.ai"),
  title: {
    default: "VELTRIX AI — Intelligent Operations Engine",
    template: "%s — VELTRIX AI",
  },
  description:
    "The operations engine built for teams who refuse to scale with chaos. Automate workflows, align teams, and unlock growth.",
  applicationName: "VELTRIX AI",
  keywords: [
    "AI operations",
    "workflow automation",
    "business OS",
    "analytics engine",
    "team workspace",
    "CRM sync",
  ],
  authors: [{ name: "VELTRIX AI" }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    title: "VELTRIX AI — Intelligent Operations Engine",
    description:
      "Intelligence that runs the room. Automate operations, align teams, and scale without chaos.",
    siteName: "VELTRIX AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "VELTRIX AI — Intelligent Operations Engine",
    description:
      "The operations engine built for teams who refuse to scale with chaos.",
  },
};

export const viewport = {
  themeColor: "#0e0c09",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body
        className="min-h-full flex flex-col bg-bg text-text font-sans overflow-x-clip"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}

