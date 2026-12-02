"use client";


import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./styles.css";


/* ------------------------------------------------------------------
   ACONTECIMENTOS
   Para adicionar um novo, copie um bloco e preencha:
   - date: "AAAA-MM-DD"  (o mês e o ano são calculados sozinhos)
   - title: título do acontecimento
   - description: texto curto sobre o que aconteceu
   - category: ex. "Projeto", "Evento", "Parceria", "Certificação"
   - image: (opcional) caminho da imagem, ex. "/portfolio/evento.jpg"
------------------------------------------------------------------- */
const EVENTS = [
    {
        date: "2026-04",
        title: "Gestores do Futuro",
        description: "Planejamento de funções, departamentos, debates e ações práticas para o desenvolvimento da empresa.",
        category: "Projeto",
        image: "",
    },
    {
        date: "2026-05",
        title: "Ação do Espro na Unimetrocamp",
        description:
            "Palestra de conscientização sobre o Mio Laranja, campanha criada para o combate ao abuso e exploração sexual de crianças e adolescentes no Brasil.",
        category: "Evento",
        image: "",
    },
    {
        date: "2026-06",
        title: "De Olho no Futuro",
        description:
            "Diversas palestras e histórias inspiradoras sobre plano de carreira e futuro com o objetivo de motivar e encorajar os jovens do ESPRO no mundo do trabalho e na vida pessoal.",
        category: "Projeto",
        image: "",
    },
    {
        date: "2026-06",
        title: "Projeto de Reciclagem",
        description:
            "Fizemos um ponto de coleta para arrecadar materiais recicláveis para uma ação social.",
        category: "Projeto",
        image: "",
    },
    {
        date: "2026-07",
        title: "Palestra Carreira e Futuro",
        description:
            "Tivemos o privilégio de ouvir uma palestra com o objetivo de nos incentivar e engajar, sobre carreira e futuro.",
        category: "Evento",
        image: "",
    },
    {
        date: "2026-07",
        title: "Dinâmica de Expectativas",
        description:
            "Dinâmica sobre alinhamento de expectativas, experiências e como foi nossa experiência na espro e na empresa",
        category: "Dinâmica",
        image: "",
    },
    {
        date: "2026-08",
        title: "Palestra de Agosto Lilás",
        description:
            "Palestra onde nos foi explicado, que esse mês é voltado para a campanha nacional de concientização, prevenção e combate à violência contra a mulher.",
        category: "Palestra",
        image: "",
    },
    {
        date: "2026-09",
        title: "Visita à Ana-Brasil",
        description:
            "Visita à instituição Ana-Brasil, onde jovens levaram nossos materiais recicláveis arrecadados para a instituição, e fizemos brinquedos com esses materiais.",
        category: "Visita",
        image: "",
    },
    {
        date: "2026-09",
        title: "Setembro Amarelo",
        description: "Nossos jovens participaram de um encontro especial de acolhimento e conversa sobre saúde mental e valorização da vida.",
        category: "Evento",
        image:"",
    },
    {
        date: "2026-10",
        title: "Campanha Virtual - Outubro Rosa",
        description: "Os jovens se mobilizaram em uma campanha virtual de conscientização pelo Outubro Rosa, visando a importância da prevenção sobre o câncer de mama.",
        category: "Projeto",
        image: "",
    },
    {
        date: "2026-11",
        title: "Consciência Negra",
        description: "Participação de uma palestra conscientizante sobre a Consciência Negra, um momento de reflexão profunda, troca e aprendizado que faz toda a diferença na nossa formação.",
        category: "Palestra",
        image: "./image.png"
    },
    {
        date: "2026-11",
        title: "Jogo Empresarial - Syngenta",
        description: "Vivemos a experiência de apresentar nossa empresa para a Syngenta em um jogo empresarial cheio de desafios e criatividade.",
        category: "Evento",
        image: ""
    }
];


const MONTHS = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
];


function parseDate(iso) {
    const [year, month, day] = iso.split("-").map(Number);
    return { year, month, day };
}


export default function Portfolio() {
    const years = useMemo(
        () =>
            [...new Set(EVENTS.map((e) => parseDate(e.date).year))].sort(
                (a, b) => b - a
            ),
        []
    );


    const [selectedYear, setSelectedYear] = useState(years[0]);


    // Agrupa os acontecimentos do ano selecionado por mês (do mais recente ao mais antigo)
    const groups = useMemo(() => {
        const byMonth = {};


        EVENTS.filter((e) => parseDate(e.date).year === selectedYear)
            .sort((a, b) => (a.date < b.date ? 1 : -1))
            .forEach((event) => {
                const { month } = parseDate(event.date);
                if (!byMonth[month]) byMonth[month] = [];
                byMonth[month].push(event);
            });


        return Object.keys(byMonth)
            .map(Number)
            .sort((a, b) => b - a)
            .map((month) => ({ month, events: byMonth[month] }));
    }, [selectedYear]);


    return (
        <>
            <Navbar />


            <main className="w-full min-w-0 overflow-x-hidden">
                {/* Cabeçalho */}
                <section className="pf-header">
                    <div className="pf-container">
                        <h1 className="pf-title">Portfólio</h1>
                        <p className="pf-subtitle">
                            A trajetória da empresa mês a mês: projetos entregues, parcerias,
                            eventos e conquistas.
                        </p>
                    </div>
                </section>


                {/* Linha do tempo */}
                <section className="pf-section">
                    <div className="pf-container">
                        {/* Filtro por ano */}
                        <div className="pf-years" role="tablist" aria-label="Filtrar por ano">
                            {years.map((year) => (
                                <button
                                    key={year}
                                    type="button"
                                    role="tab"
                                    aria-selected={year === selectedYear}
                                    className={`pf-year ${year === selectedYear ? "is-active" : ""}`}
                                    onClick={() => setSelectedYear(year)}
                                >
                                    {year}
                                </button>
                            ))}
                        </div>


                        {groups.length === 0 ? (
                            <p className="pf-empty">
                                Nenhum acontecimento cadastrado em {selectedYear}.
                            </p>
                        ) : (
                            <div className="pf-timeline">
                                {groups.map(({ month, events }) => (
                                    <div className="pf-month" key={`${selectedYear}-${month}`}>
                                        <h2 className="pf-month-label">
                                            <span className="pf-month-name">{MONTHS[month - 1]}</span>
                                            <span className="pf-month-year">{selectedYear}</span>
                                        </h2>


                                        <ul className="pf-events">
                                            {events.map((event) => {
                                                const { day } = parseDate(event.date);
                                                return (
                                                    <li className="pf-card" key={event.date + event.title}>
                                                        {event.image ? (
                                                            <img
                                                                src={event.image}
                                                                alt={event.title}
                                                                className="pf-card-image"
                                                                loading="lazy"
                                                            />
                                                        ) : null}


                                                        <div className="pf-card-body">
                                                            <div className="pf-card-meta">
                                                                <span className="pf-card-day">Dia {day}</span>
                                                                <span className="pf-card-tag">
                                                                    {event.category}
                                                                </span>
                                                            </div>


                                                            <h3 className="pf-card-title">{event.title}</h3>
                                                            <p className="pf-card-text">{event.description}</p>
                                                        </div>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            </main>


            <Footer />
        </>
    );
}