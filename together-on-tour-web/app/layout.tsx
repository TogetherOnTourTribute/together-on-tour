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
        <header className="fixed top-0 z-50 w-full border-b border-neutral-800 bg-black/80 backdrop-blur">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
            <a
              href="/"
              className="text-2xl font-bold tracking-[0.2em] transition hover:text-yellow-400"
            >
              TOGETHER ON TOUR
            </a>

            <div className="flex items-center gap-8 text-sm uppercase tracking-widest">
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
            </div>
          </nav>
        </header>

        <main className="flex-1 pt-24">
          {children}
        </main>

        <footer className="mt-auto border-t border-neutral-800 bg-neutral-950">
          <div className="mx-auto max-w-7xl px-6 py-10 text-center">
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
              images, graphics, logos, design, and other materials, is protected
              by copyright. Any unauthorized reproduction, distribution, or use
              without prior written permission from Together On Tour is strictly
              prohibited.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}