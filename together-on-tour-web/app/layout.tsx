import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Together On Tour | Harry Styles Tribute Nederland",
  description:
    "Together On Tour is een professionele Harry Styles tribute act in Nederland. Boek Joey voor festivals, evenementen, theaters en privéshows.",
  keywords: [
    "Harry Styles tribute",
    "Harry Styles tribute Nederland",
    "Harry Styles imitator",
    "tribute act Nederland",
    "Together On Tour",
    "Harry Styles show boeken",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="min-h-full flex flex-col bg-black text-white">

        <header className="fixed top-0 z-50 w-full bg-black/80 backdrop-blur">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

            <div className="text-xl font-bold tracking-wide">
              TOGETHER ON TOUR
            </div>

            <div className="flex gap-6 text-sm">
              <a href="/" className="hover:text-yellow-400">
                Home
              </a>

              <a href="/over-ons" className="hover:text-yellow-400">
                Over ons
              </a>

              <a href="/show" className="hover:text-yellow-400">
                De show
              </a>

              <a href="/fotos" className="hover:text-yellow-400">
                Foto's
              </a>

              <a href="/contact" className="hover:text-yellow-400">
                Contact
              </a>
            </div>

          </nav>
        </header>


        <main className="flex-1 pt-20">
          {children}
        </main>


        <footer className="border-t border-neutral-800 bg-neutral-950 px-6 py-10 text-center">

          <div className="flex justify-center gap-6 text-3xl">

            <a
              href="https://www.instagram.com/togetherontourtribute"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-yellow-400"
            >
              📷
            </a>

            <a
              href="mailto:TogetherOnTourTribute@outlook.com"
              className="transition hover:text-yellow-400"
            >
              ✉️
            </a>

            <a
              href="https://www.tiktok.com/@togetherontourtribute"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-yellow-400"
            >
              ♪
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-yellow-400"
            >
              ▶️
            </a>

          </div>


          <p className="mt-8 text-sm text-gray-400">
            © {new Date().getFullYear()} Together On Tour. Alle rechten voorbehouden.
          </p>


          <p className="mx-auto mt-3 max-w-2xl text-xs text-gray-500">
            Het is niet toegestaan om teksten, ontwerpen, afbeeldingen, logo's
            of andere onderdelen van deze website zonder voorafgaande
            schriftelijke toestemming te kopiëren, verspreiden of gebruiken.
          </p>

        </footer>

      </body>
    </html>
  );
}