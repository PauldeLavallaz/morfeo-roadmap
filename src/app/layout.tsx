import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Roadmap | Morfeo Academy",
  description: "Tu camino para dominar ComfyUI y sistemas de contenido automatizado con IA",
  openGraph: {
    title: "Roadmap | Morfeo Academy",
    description: "Tu camino para dominar ComfyUI y sistemas de contenido automatizado con IA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
