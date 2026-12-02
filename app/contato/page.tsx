"use client";


import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";


/* Troque pelos dados reais da empresa */
const CONTATOS = [
  { titulo: "E-mail", valor: "contato@suaempresa.com.br" },
  { titulo: "Telefone", valor: "(00) 0000-0000" },
  { titulo: "Endereço", valor: "Rua Exemplo, 123 — Cidade/UF" },
];


const campo =
  "w-full rounded-lg border-2 border-[#DBE6DD] bg-[#F4F7F4] px-4 py-3 text-base text-[#1E462E] placeholder:text-[#7A8F80] outline-none transition focus:border-[#4CAF50] focus:bg-white";


export default function Contato() {
  const [dados, setDados] = useState({ nome: "", email: "", mensagem: "" });
  const [status, setStatus] = useState("idle"); // idle | enviando | ok | erro


  const atualizar = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) =>
    setDados((d) => ({ ...d, [e.target.name]: e.target.value }));


  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("enviando");


    try {
      const res = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
      });


      if (!res.ok) throw new Error("Falha no envio");


      setDados({ nome: "", email: "", mensagem: "" });
      setStatus("ok");
    } catch {
      setStatus("erro");
    }
  }


  return (
    <>
      <Navbar />


      <main className="w-full min-w-0 overflow-x-hidden">
        {/* Cabeçalho */}
        <section className="w-full bg-gradient-to-br from-[#F4F9F4] via-[#E3F2E6] to-[#C8E6CF] py-12 sm:py-16 lg:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-[#1E462E] sm:text-4xl lg:text-5xl">
              Fale com a gente
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#333333] sm:text-base lg:text-lg">
              Conte um pouco sobre o seu resíduo ou projeto e responderemos o
              quanto antes.
            </p>
          </div>
        </section>


        {/* Conteúdo */}
        <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:px-8">
            {/* Informações */}
            <div>
              <h2 className="text-2xl font-bold text-[#1E462E] sm:text-3xl">
                Outras formas de contato
              </h2>


              <dl className="mt-6 space-y-5">
                {CONTATOS.map((item) => (
                  <div
                    key={item.titulo}
                    className="border-l-4 border-[#4CAF50] pl-4"
                  >
                    <dt className="text-sm font-semibold text-[#1E462E]">
                      {item.titulo}
                    </dt>
                    <dd className="mt-1 text-base text-[#333333]">
                      {item.valor}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>


            {/* Formulário */}
            <form
              onSubmit={enviar}
              className="rounded-2xl border-t-4 border-[#4CAF50] bg-[#F4F7F4] p-5 shadow-lg sm:p-8"
            >
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="nome"
                    className="mb-2 block text-sm font-semibold text-[#1E462E]"
                  >
                    Nome
                  </label>
                  <input
                    id="nome"
                    name="nome"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={100}
                    value={dados.nome}
                    onChange={atualizar}
                    placeholder="Seu nome"
                    className={campo}
                  />
                </div>


                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-[#1E462E]"
                  >
                    E-mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={150}
                    value={dados.email}
                    onChange={atualizar}
                    placeholder="voce@email.com"
                    className={campo}
                  />
                </div>


                <div>
                  <label
                    htmlFor="mensagem"
                    className="mb-2 block text-sm font-semibold text-[#1E462E]"
                  >
                    Mensagem
                  </label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    required
                    rows={6}
                    maxLength={2000}
                    value={dados.mensagem}
                    onChange={atualizar}
                    placeholder="Como podemos ajudar?"
                    className={`${campo} resize-y`}
                  />
                </div>
              </div>


              <button
                type="submit"
                disabled={status === "enviando"}
                className="mt-6 w-full rounded-lg bg-[#1E462E] px-6 py-3 text-base font-bold text-white transition hover:bg-[#2E7D4F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E462E] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "enviando" ? "Enviando..." : "Enviar mensagem"}
              </button>


              <p
                role="status"
                aria-live="polite"
                className={`mt-4 text-sm font-semibold ${status === "erro" ? "text-[#B3261E]" : "text-[#1E462E]"
                  }`}
              >
                {status === "ok" &&
                  "Mensagem enviada! Responderemos em breve."}
                {status === "erro" &&
                  "Não foi possível enviar agora. Tente novamente em instantes."}
              </p>
            </form>
          </div>
        </section>
      </main>


      <Footer />
    </>
  );
}