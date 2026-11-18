
export default function About() {
  return (
    <section
      id="sobre"
      className="w-full bg-[#F4F7F4] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <h2 className="text-3xl font-bold text-[#1E462E] sm:text-4xl lg:text-5xl">
            Sobre a Bioenergy
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#333333] sm:text-base lg:text-lg">
          A Bioenergy acredita que sustentabilidade e inovação caminham juntas. Por isso, trabalhamos para gerar energia limpa com eficiência, valorizando a ética, o trabalho em equipe e a responsabilidade ambiental. Nosso propósito é contribuir para uma economia mais sustentável e um futuro melhor para todos.


          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

          <div className="rounded-xl border-l-4 border-[#4CAF50] bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl sm:p-7 lg:p-8">
            <h3 className="mb-3 text-xl font-bold text-[#1E462E] sm:text-2xl">
              Missão
            </h3>

            <p className="text-sm leading-relaxed text-[#333333] sm:text-base">
              Desenvolver soluções sustentáveis que gerem valor para
              clientes, parceiros e sociedade, contribuindo para a
              preservação do meio ambiente.
            </p>
          </div>

          <div className="rounded-xl border-l-4 border-[#4CAF50] bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl sm:p-7 lg:p-8">
            <h3 className="mb-3 text-xl font-bold text-[#1E462E] sm:text-2xl">
              Visão
            </h3>

            <p className="text-sm leading-relaxed text-[#333333] sm:text-base">
              Ser referência nacional em inovação e sustentabilidade,
              impulsionando a transição para fontes de energia mais limpas.
            </p>
          </div>

          <div className="rounded-xl border-l-4 border-[#4CAF50] bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl sm:col-span-2 sm:p-7 lg:col-span-1 lg:p-8">
            <h3 className="mb-3 text-xl font-bold text-[#1E462E] sm:text-2xl">
              Valores
            </h3>

            <ul className="space-y-2 text-sm text-[#333333] sm:text-base">
              <li>• Sustentabilidade</li>
              <li>• Ética</li>
              <li>• Inovação</li>
              <li>• Excelência</li>
              <li>• Responsabilidade Ambiental</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
