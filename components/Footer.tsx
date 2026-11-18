
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-green-950 text-white">
      <div className="container mx-auto px-6 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          <div>
            <h3 className="text-2xl font-bold mb-4">
              Bioenergy
            </h3>

            <p className="text-gray-300">
              Soluções sustentáveis para um futuro melhor.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">
              Navegação
            </h4>

            <ul className="space-y-2 text-gray-300">
              <li><Link href="/" className="hover:text-green-400">Home</Link></li>
              <li><Link href="/blog" className="hover:text-green-400">Blog</Link></li>
              <li><Link href="/projetos" className="hover:text-green-400">Projetos</Link></li>
              <li><Link href="/contato" className="hover:text-green-400">Contato</Link></li>
            </ul>
          </div>

         <div>
            <h4 className="font-bold mb-4">
              Contato
            </h4>

            <p>📧 contato@bioenergy.com.br</p>
            <p>📞 (19) 9923-5476</p>
            <p>📍 Campinas - SP</p>
          </div>

          <div>
            <h4 className="font-bold mb-4">
              Redes Sociais
            </h4>

            <Link
              href="https://www.instagram.com/bioenergyco/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gray-300 hover:text-green-400 transition"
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

        <div className="border-t border-green-800 mt-10 pt-6 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} Bioenergy. Todos os direitos reservados.
        </div>

      </div>
    </footer>
  );
}
