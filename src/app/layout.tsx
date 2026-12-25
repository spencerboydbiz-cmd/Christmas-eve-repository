import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const OG_IMAGE = "https://spencerboydbiz-cmd.github.io/Christmas-eve-repository/stills/closing_poster.jpg";

export const metadata: Metadata = {
  title: "Christmas Eve — The Smith Family Premiere",
  description:
    "The Smith Family Christmas Eve documentary premiere. Filmed December 24, 2026. 4m 29s • 2:1 Widescreen.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta property="og:title" content="Christmas Eve — The Smith Family Premiere" />
        <meta
          property="og:description"
          content="A Smith Family documentary premiere. Filmed on December 24, 2026. In honor of Bill & Peggy Smith."
        />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:alt" content="The Smith Family Merry Christmas premiere poster" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Christmas Eve — The Smith Family Premiere" />
        <meta name="twitter:image" content={OG_IMAGE} />
        <link rel="icon" href="/Christmas-eve-repository/favicon.ico" />
      </head>
      <body className={`${serif.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
