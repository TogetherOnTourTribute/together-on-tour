import type { Metadata } from "next";
import "./globals.css";

import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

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

        <header className="fixed top-0 z-50 w-full bg-black/80 backdrop-blur border-b border-neutral-800">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

            <a
              href="/"
              className="text-xl font-bold tracking-widest transition hover:text-yellow-400"
            >
              TOGETHER ON TOUR
            </a>


            <div className="flex items-center gap-6 text-sm">

              <a href="/" className="transition hover:text-yellow-400">
                Home
              </a>

              <a href="/over-ons" className="transition hover:text-yellow-400">
                Over ons
              </a>

              <a href="/show" className="transition hover:text-yellow-400">
                De show
              </a>

              <a href="/fotos" className="transition hover:text-yellow-400">
                Foto's
              </a>

              <a href="/contact" className="transition hover:text-yellow-400">
                Contact
              </a>


              {/* Taalmenu */}
              <div className="group relative">

                <button className="flex items-center gap-2 transition hover:text-yellow-400">
                  🇳🇱 NL
                  <span className="text-xs">▼</span>
                </button>


                <div className="absolute right-0 mt-3 hidden w-44 rounded-lg border border-neutral-800 bg-neutral-950 p-2 shadow-xl group-hover:block">

                  <button className="block w-full rounded px-3 py-2 text-left transition hover:bg-neutral-800">
                    🇳🇱 Nederlands
                  </button>

                  <button className="block w-full rounded px-3 py-2 text-left transition hover:bg-neutral-800">
                    🇬🇧 English
                  </button>

                  <button className="block w-full rounded px-3 py-2 text-left transition hover:bg-neutral-800">
                    🇩🇪 Deutsch
                  </button>

                  <button className="block w-full rounded px-3 py-2 text-left transition hover:bg-neutral-800">
                    🇫🇷 Français
                  </button>

                </div>

              </div>

            </div>

          </nav>
        </header>


        <main className="flex-1 pt-20">
          {children}
        </main>


        <footer className="border-t border-neutral-800 bg-neutral-950 px-6 py-10 text-center">

          <div className="mb-6 flex justify-center gap-8 text-3xl">

            <a
              href="https://www.instagram.com/togetherontourtribute"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-pink-500"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>


            <a
              href="mailto:TogetherOnTourTribute@outlook.com"
              className="transition hover:text-blue-400"
              aria-label="Email"
            >
              <MdEmail />
            </a>


            <a
              href="https://www.tiktok.com/@togetherontourtribute"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
              aria-label="TikTok"
            >
              <FaTiktok />
            </a>


            <a
              href="https://www.youtube.com/@TogetherOnTourTribute"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-red-600"
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>

          </div>


          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Together On Tour. All Rights Reserved.
          </p>


          <p className="mx-auto mt-4 max-w-3xl text-xs leading-6 text-gray-500">
            All content on this website, including but not limited to text,
            images, graphics, logos, design and other materials, is protected by
            copyright. Any unauthorized reproduction, distribution or use
            without prior written permission from Together On Tour is strictly
            prohibited.
          </p>

        </footer>

      </body>
    </html>
  );
}