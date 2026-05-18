import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Barbara Ellen",
    template: "%s | Barbara Ellen",
  },
  description:
    "Barbara Ellen",
  keywords: [
    "psicologia infantil",
    "neurodesenvolvimento",
    "aprendizagem",
    "psicopedagogia",
    "Guarujá",
    "Espaço Florescer",
  ],
  authors: [{ name: "Barbara Ellen" }],
  creator: "Barbara Ellen",
  metadataBase: new URL("https://www.barbaraellen.com.br"),
  openGraph: {
    title: "Barbara Ellen",
    description:
      "Barbara Ellen",
    url: "https://www.barbaraellen.com.br",
    siteName: "Barbara Ellen",
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/Logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}