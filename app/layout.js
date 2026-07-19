import "./globals.css";

export const metadata = {
  title: "Bitácora Estelar",
  description: "Consumo de la API pública NASA APOD a través de una arquitectura SOA desacoplada",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <nav className="border-b border-comet/20 px-6 py-4 flex items-center justify-between max-w-4xl mx-auto">
          <a href="/" className="font-display text-xl text-stardust tracking-wide">
            Bitácora Estelar
          </a>
          <div className="flex gap-6 text-sm text-comet">
            <a href="/" className="hover:text-stardust transition">Explorar</a>
            <a href="/favorites" className="hover:text-stardust transition">Mis favoritos</a>
          </div>
        </nav>
        <main className="max-w-4xl mx-auto px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
