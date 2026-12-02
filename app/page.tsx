import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/about";
import CalculadoraBioenergia from "@/components/CalculadoraBioenergia/CalculadoraBioenergia";
import Footer from "@/components/Footer";


export default function Home() {
  return (
    <>
      <Navbar />


      <main className="w-full min-w-0 overflow-x-hidden">
        <Hero />


        <About />


        <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">


            <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
              <h2 className="text-3xl font-bold text-[#1E462E] sm:text-4xl lg:text-5xl">
                Nossos Projetos
              </h2>


              <p className="mt-4 text-sm leading-relaxed text-[#333333] sm:text-base lg:text-lg">
                Desenvolvemos soluções sustentáveis para geração de energia
                renovável e preservação ambiental.
              </p>
            </div>


            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">


              <div className="rounded-xl border-t-4 border-[#4CAF50] bg-[#F4F7F4] p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl sm:p-7 lg:p-8">
                <h3 className="mb-3 text-xl font-bold text-[#1E462E] sm:text-2xl">
                  Economia circular
                </h3>
                <p className="text-sm leading-relaxed text-[#333333] sm:text-base">
                  Trazendo novas utilidades para o descarte industrial retroalimentando a empresa novamente.
                </p>
              </div>


              <div className="rounded-xl border-t-4 border-[#4CAF50] bg-[#F4F7F4] p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl sm:p-7 lg:p-8">
                <h3 className="mb-3 text-xl font-bold text-[#1E462E] sm:text-2xl">
                  Biomassa
                </h3>
                <p className="text-sm leading-relaxed text-[#333333] sm:text-base">
                  Transformação de resíduos orgânicos em energia limpa.
                </p>
              </div>


              <div className="rounded-xl border-t-4 border-[#4CAF50] bg-[#F4F7F4] p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl sm:col-span-2 sm:p-7 lg:col-span-1 lg:p-8">
                <h3 className="mb-3 text-xl font-bold text-[#1E462E] sm:text-2xl">
                  Sustentabilidade
                </h3>
                <p className="text-sm leading-relaxed text-[#333333] sm:text-base">
                  Projetos focados na redução dos impactos ambientais.
                </p>
              </div>


            </div>
          </div>
        </section>


        <section className="w-full bg-[#F4F7F4] py-12 sm:py-16 lg:py-20" >
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
            <h2 className="text-3xl font-bold text-[#1E462E] sm:text-4xl lg:text-5xl">
              Calculadora Bioenergia
            </h2>


            <p className="mt-4 text-sm leading-relaxed text-[#333333] sm:text-base lg:text-lg">
              Com a Calculadora Bioenergy, você pode estimar o potencial de geração de energia a partir de diferentes fontes de biomassa. Uma ferramenta prática e intuitiva que transforma informações em resultados, ajudando você a compreender as possibilidades da bioenergia e seu papel na construção de um futuro mais sustentável.
            </p>
          </div>
          <CalculadoraBioenergia />
        </section>
      </main>


      <Footer />
    </>
  );
}
