"use client";


import { useState } from "react";


const RESIDUOS = [
    { id: "alimentar", label: "Alimentar", tarifa: 0.2 },
    { id: "lodo", label: "Lodo", tarifa: 0.15 },
    { id: "jardinagem", label: "Jardinagem", tarifa: 0.1 },
    { id: "madeira", label: "Madeira", tarifa: 0.12 },
];


const brl = (v) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });


export default function CalculadoraBioenergia() {
    const [tipo, setTipo] = useState("");
    const [qtd, setQtd] = useState("");
    const [gasto, setGasto] = useState("");


    const residuo = RESIDUOS.find((r) => r.id === tipo);
    const q = Number(qtd);
    const g = Number(gasto);


    const pronto =
        residuo &&
        qtd !== "" &&
        gasto !== "" &&
        Number.isFinite(q) &&
        Number.isFinite(g) &&
        q > 0 &&
        g >= 0;


    let r = null;
    if (pronto) {
        const novoCusto = q * residuo.tarifa;
        const economia = g - novoCusto;
        r = {
            novoCusto,
            economia,
            economiaAnual: economia * 12,
            percentual: g > 0 ? (economia / g) * 100 : 0,
        };
    }


    const limpar = () => {
        setTipo("");
        setQtd("");
        setGasto("");
    };


    const negativo = r && r.economia < 0;


    return (
        <div className="mx-auto grid w-full max-w-4xl overflow-hidden rounded-2xl border-t-4 border-[#4CAF50] bg-white shadow-xl lg:grid-cols-[1.1fr_1fr]">
            {/* Formulário */}
            <div className="p-5 sm:p-8">
                <p className="mb-2 text-sm font-semibold text-[#1E462E]">
                    Tipo de resíduo
                </p>
                <div className="grid grid-cols-2 gap-2">
                    {RESIDUOS.map((item) => {
                        const ativo = item.id === tipo;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                aria-pressed={ativo}
                                onClick={() => setTipo(item.id)}
                                className={`rounded-lg border-2 px-3 py-3 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4CAF50] ${ativo
                                        ? "border-[#1E462E] bg-[#1E462E] font-semibold text-white"
                                        : "border-[#DBE6DD] bg-[#F4F7F4] text-[#333333] hover:border-[#4CAF50]"
                                    }`}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                </div>


                <label
                    htmlFor="calc-qtd"
                    className="mb-2 mt-6 block text-sm font-semibold text-[#1E462E]"
                >
                    Quantidade por mês
                </label>
                <div className="flex items-baseline gap-2 rounded-lg border-2 border-[#DBE6DD] bg-[#F4F7F4] px-4 py-3 focus-within:border-[#4CAF50]">
                    <input
                        id="calc-qtd"
                        type="number"
                        min="0"
                        step="any"
                        inputMode="decimal"
                        placeholder="1000"
                        value={qtd}
                        onChange={(e) => setQtd(e.target.value)}
                        className="min-w-0 flex-1 bg-transparent text-2xl font-semibold text-[#1E462E] outline-none"
                    />
                    <span className="text-sm text-[#7A8F80]">kg</span>
                </div>
                <input
                    type="range"
                    min="0"
                    max="10000"
                    step="50"
                    value={Math.min(Number(qtd) || 0, 10000)}
                    onChange={(e) => setQtd(e.target.value)}
                    aria-label="Quantidade em kg"
                    className="mt-4 w-full accent-[#4CAF50]"
                />


                <label
                    htmlFor="calc-gasto"
                    className="mb-2 mt-6 block text-sm font-semibold text-[#1E462E]"
                >
                    Gasto atual com descarte
                </label>
                <div className="flex items-baseline gap-2 rounded-lg border-2 border-[#DBE6DD] bg-[#F4F7F4] px-4 py-3 focus-within:border-[#4CAF50]">
                    <span className="text-sm text-[#7A8F80]">R$</span>
                    <input
                        id="calc-gasto"
                        type="number"
                        min="0"
                        step="any"
                        inputMode="decimal"
                        placeholder="800"
                        value={gasto}
                        onChange={(e) => setGasto(e.target.value)}
                        className="min-w-0 flex-1 bg-transparent text-2xl font-semibold text-[#1E462E] outline-none"
                    />
                    <span className="text-sm text-[#7A8F80]">/mês</span>
                </div>
            </div>


            {/* Resultado */}
            <div className="flex flex-col bg-gradient-to-br from-[#1E462E] to-[#2E7D4F] p-5 text-white sm:p-8">
                <div
                    className="flex flex-1 flex-col justify-center text-center"
                    aria-live="polite"
                >
                    <p className="text-sm opacity-80">Economia mensal</p>
                    <p
                        className={`my-2 break-words text-4xl font-bold sm:text-5xl ${negativo ? "text-[#FFB4A8]" : "text-[#ffffff]"
                            }`}
                    >
                        {r ? brl(r.economia) : "R$ 0,00"}
                    </p>


                    <div className="my-5 h-px bg-white/20" />


                    <div className="grid grid-cols-2 gap-4 text-left">
                        <div>
                            <p className="text-xs opacity-80">Economia anual</p>
                            <p className="mt-1 text-base font-bold sm:text-lg">
                                {r ? brl(r.economiaAnual) : "—"}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs opacity-80">Novo custo</p>
                            <p className="mt-1 text-base font-bold sm:text-lg">
                                {r ? brl(r.novoCusto) : "—"}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs opacity-80">Variação</p>
                            <p className="mt-1 text-base font-bold sm:text-lg">
                                {r ? `${r.percentual.toFixed(1).replace(".", ",")}%` : "—"}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs opacity-80">Tarifa</p>
                            <p className="mt-1 text-base font-bold sm:text-lg">
                                {r ? `${brl(residuo.tarifa)}/kg` : "—"}
                            </p>
                        </div>
                    </div>
                </div>


                <button
                    type="button"
                    onClick={limpar}
                    className="mt-6 rounded-lg border-2 border-white/60 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#1E462E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                    Limpar
                </button>
            </div>
        </div>
    );
}
