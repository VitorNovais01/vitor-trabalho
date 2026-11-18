
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#1E462E] text-white">

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          <div>
            <h3 className="mb-4 text-2xl font-bold">
              Bioenergy
            </h3>

            <p className="text-sm leading-relaxed text-gray-200 sm:text-base">
              Soluções sustentáveis para um futuro melhor.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-bold text-[#4CAF50]">
              Navegação
            </h4>

            <ul className="space-y-3 text-sm text-gray-200 sm:text-base">
              <li><Link href="/" className="transition hover:text-[#4CAF50]">Home</Link></li>
              <li><Link href="/blog" className="transition hover:text-[#4CAF50]">Blog</Link></li>
              <li><Link href="/projetos" className="transition hover:text-[#4CAF50]">Projetos</Link></li>
              <li><Link href="/contato" className="transition hover:text-[#4CAF50]">Contato</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold text-[#4CAF50]">
              Contato
            </h4>

            <div className="space-y-3 break-words text-sm text-gray-200 sm:text-base">
              <p>📧 contato@bioenergy.com.br</p>
              <p>📞 (19) 9923-5476</p>
              <p>📍 Campinas - SP</p>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-bold text-[#4CAF50]">
              Redes Sociais
            </h4>

            <Link
              href="https://www.instagram.com/bioenergyco/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gray-200 transition hover:text-[#4CAF50] sm:text-base"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="18" cy="6" r="1" />
              </svg>

              Instagram
            </Link>
          </div>

        </div>

        <div className="mt-10 border-t border-white/20 pt-6 text-center text-xs text-gray-300 sm:text-sm">
          © {new Date().getFullYear()} Bioenergy. Todos os direitos reservados.
        </div>

      </div>
    </footer>
  );
}
