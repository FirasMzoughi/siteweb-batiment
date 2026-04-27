import "./globals.css";

export const metadata = {
  title: "ABL Expert Renov | Rénovation et travaux du bâtiment",
  description:
    "ABL Expert Renov accompagne vos projets de rénovation intérieure à Paris et en Île-de-France avec une approche fiable, soignée et réactive.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
