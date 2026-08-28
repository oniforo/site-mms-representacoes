import { Archivo, IBM_Plex_Mono } from "next/font/google";

import "./globals.css";

// Archivo ships a width axis — the display voice runs expanded, the body stays normal.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const description =
  "A MMS Representações atua principalmente no setor de materiais de construção, oferecendo soluções de alta qualidade diretamente das principais fábricas do Brasil.";

export const metadata = {
  metadataBase: new URL("https://mms-representacoes-nextjs.vercel.app"),
  title: {
    default: "MMS Representações",
    template: "%s | MMS Representações",
  },
  description,
  openGraph: {
    title: "MMS Representações",
    description,
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    // The font variables live on <html> so Tailwind's preflight, which sets
    // font-family there, can actually resolve them.
    <html
      lang="pt-BR"
      className={`${archivo.variable} ${plexMono.variable} scroll-smooth scroll-pt-20`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
