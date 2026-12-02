
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-[#1E462E] text-white shadow-lg">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-4 py-4 sm:flex-row sm:px-6 lg:px-8">

        <Link
          href="/"
          className="text-2xl font-bold tracking-wide transition hover:text-[#4CAF50]"
        >
          Bioenergy
        </Link>

        <div className="flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm sm:w-auto sm:gap-6 sm:text-base">

          <Link href="/" className="transition hover:text-[#4CAF50]">
            Home
          </Link>

          <Link href="/blog" className="transition hover:text-[#4CAF50]">
            Blog
          </Link>

          <Link href="/portifolio" className="transition hover:text-[#4CAF50]">
            Portifólio
          </Link>

          <Link href="/contato" className="transition hover:text-[#4CAF50]">
            Contato
          </Link>

        </div>
      </div>
    </nav>
  );
}
