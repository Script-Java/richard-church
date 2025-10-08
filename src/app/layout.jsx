import "./globals.css";

export const metadata = {
  title: "Ministerio Cristo Es La Roca",
  description: "Iglesia cristiana — Salmos 18:2",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-[#F5F7F8] text-[#0F172A] antialiased">{children}</body>
    </html>
  );
}
