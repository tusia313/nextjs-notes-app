import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

//główny layout dla katalogu app/. Next.js traktuje go jak wspólną ramkę dla wszystkich podstron
export default function RootLayout({
  //{ children } — puste miejsce („slot”), w które Next.js wpina aktualnie otwartą stronę (np. HomePage dla / albo NotesPage dla /notes).
  children,
}: 
//typowanie w TypeScriptcie: children może być dowolnym elementem renderowalnym w Reactcie (React.ReactNode), a Readonly oznacza, że nie modyfikujemy tego obiektu propsów wewnątrz funkcji.
Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      {/* W <body> masz tu kilka klas pomocniczych (m.in. czcionkę font-mono i pełną wysokość ekranu min-h-screen), ale najważniejsze jest to, że wszystko, co włożysz do <body>, będzie wspólne dla całej aplikacji!!!. */}
      <body className="min-h-screen font-mono antialiased">
        <div className="mx-auto max-w-4xl px-4 py-6">
          <header className="retro-box-sm mb-8 flex items-center justify-between px-4 py-3">
            <span className="text-sm font-bold tracking-tight">
              C:\NOTES\APP.EXE
            </span>

            <nav aria-label="Główna nawigacja" className="flex gap-3">
              <Link href="/" className="retro-btn px-3 py-1 text-sm font-bold">
                Home
              </Link>
              <Link
                href="/notes"
                className="retro-btn px-3 py-1 text-sm font-bold"
              >
                Notes
              </Link>
            </nav>
          </header>
{/* Główną treść dokumentu. Dokładnie tutaj Next.js podstawia treść aktualnej podstrony. Gdy klikniesz Home, w miejsce {children} trafia HomePage; gdy klikniesz Notes, w to samo miejsce trafia NotesPage */}
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}