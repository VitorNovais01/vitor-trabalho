import Image from "next/image";
import Link from "next/link";


export default function Hero() {
  return (
    <section className="flex min-h-[auto] w-full items-center bg-gradient-to-br from-[#1E462E] via-[#1E462E] to-[#333333] py-16 text-white sm:min-h-[80vh] sm:py-20 lg:min-h-screen">


      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">


        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-16">


          <div className="text-center md:text-left">


            <span className="inline-block rounded-full border border-[#4CAF50]/50 bg-[#4CAF50]/15 px-4 py-2 text-xs font-semibold text-[#4CAF50] sm:text-sm">
              Energia Sustentável
            </span>


            <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl xl:text-6xl">
              Transformando o futuro através da
              <span className="text-[#4CAF50]">
                {" "}Bioenergia
              </span>
            </h1>


            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-gray-200 sm:text-base lg:mx-0 lg:text-lg">
              Soluções inovadoras em energia renovável,
              sustentabilidade e responsabilidade ambiental.
            </p>


            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">


              <Link
                href="/projetos"
                className="rounded-lg bg-[#4CAF50] px-6 py-3 text-center text-sm font-bold text-[#1E462E] transition hover:scale-105 hover:bg-white sm:text-base"
              >
                Conheça nossos projetos
              </Link>


              <Link
                href="/#sobre"
                className="rounded-lg border border-[#4CAF50] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#4CAF50] hover:text-[#1E462E] sm:text-base"
              >
                Saiba Mais
              </Link>


            </div>
          </div>


          <div className="flex w-full items-center justify-center">


            <Image
              src="/logo-bioenergy.png"
              alt="Logo Bioenergy"
              width={550}
              height={550}
              priority
              sizes="(max-width: 768px) 75vw, (max-width: 1024px) 45vw, 550px"
              className="h-auto w-full max-w-[280px] object-contain drop-shadow-2xl sm:max-w-sm lg:max-w-lg"
            />


          </div>


        </div>
      </div>
    </section>
  );
}
