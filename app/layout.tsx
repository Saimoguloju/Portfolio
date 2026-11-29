import type { Metadata } from "next";
import { Anton, Geist, Instrument_Serif } from "next/font/google";
import { ThemeThread } from "@/components/theme-thread";
import "./globals.css";

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const display = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const serif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument",
});

const description =
  "Moguloju Sai, Forward Deployed and Full Stack AI Engineer. I deploy production AI agents, voice AI, RAG, and CRM and WhatsApp integrations into real customer operations.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mogulojusai.vercel.app"),
  title: "Moguloju Sai - Forward Deployed & Full Stack AI Engineer",
  description,
  openGraph: {
    title: "Moguloju Sai - Forward Deployed & Full Stack AI Engineer",
    description,
    url: "https://mogulojusai.vercel.app",
    siteName: "Moguloju Sai",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moguloju Sai - Forward Deployed & Full Stack AI Engineer",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className="bg-background text-foreground antialiased">
        {children}
        <ThemeThread />
      </body>
    </html>
  );
}
