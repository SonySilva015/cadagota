"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
    Award,
    ArrowUpRight,

} from "lucide-react";

import fundo from "@/public/img/new_1.jpg";

export default function About() {
    return (
        <section
            id="sobre"
            className="relative overflow-hidden border-t border-slate-200/80 bg-slate-100/70 py-24 lg:py-32"
        >
            {/* BACKGROUND EFFECTS */}
            <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#00A8FF]/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#76D117]/10 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* HEADER */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-14 max-w-2xl"
                >
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#00A8FF]/20 bg-[#00A8FF]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#00A8FF]">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#00A8FF]" />
                        Quem Somos
                    </div>

                    <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl">
                        Construímos com propósito.
                        <br />
                        <span className="bg-gradient-to-r from-[#00A8FF] to-[#76D117] bg-clip-text text-transparent">
                            Cuidamos de cada recurso.
                        </span>
                    </h2>

                    <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                        Conheça a Cadagota, uma empresa angolana dedicada à construção
                        civil, engenharia e prestação de serviços.
                    </p>
                </motion.div>

                {/* MAIN CONTENT */}
                <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
                    {/* IMAGE */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative h-[430px] overflow-hidden rounded-[2rem] border border-slate-200/80 shadow-xl shadow-slate-200/50 sm:h-[520px]">
                            <Image
                                src={fundo}
                                alt="Equipa e projetos da Cadagota"
                                fill
                                priority
                                className="object-cover transition-transform duration-1000 hover:scale-105"
                            />

                            {/* OVERLAY */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/30 to-transparent" />



                            {/* FLOATING CARD */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/40 bg-white/90 p-5 shadow-2xl backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-6 sm:p-6"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#76D117]/30 bg-[#76D117]/15">
                                        <Award className="h-6 w-6 text-[#76D117]" />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#63b510]">
                                            O nosso compromisso
                                        </p>

                                        <h3 className="mt-1 text-sm font-bold text-slate-950 sm:text-base">
                                            Excelência em cada projeto
                                        </h3>

                                        <p className="mt-1 text-xs leading-5 text-slate-600">
                                            Qualidade, responsabilidade e atenção aos detalhes.
                                        </p>
                                    </div>

                                    <ArrowUpRight className="hidden h-5 w-5 text-slate-400 sm:block" />
                                </div>
                            </motion.div>
                        </div>

                        {/* DECORATIVE BORDER */}
                        <div className="absolute -bottom-4 -right-4 -z-0 h-24 w-24 rounded-br-[2rem] border-b-2 border-r-2 border-[#00A8FF]/30" />
                        <div className="absolute -left-4 -top-4 -z-0 h-24 w-24 rounded-tl-[2rem] border-l-2 border-t-2 border-[#76D117]/30" />
                    </motion.div>

                    {/* TEXT */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="space-y-5">
                            <p className="text-base leading-8 text-slate-700">
                                A{" "}
                                <strong className="font-bold text-slate-950">
                                    A Cada Gota é uma Cooperconstrução que atua
                                    no setor da construção civil e prestação de
                                    serviços,

                                </strong>{" "}
                                oferecendo serviços de alta qualidade
                                em obras residenciais e comerciais, além de
                                soluções inovadoras e sustentáveis

                            </p>

                            <p className="text-sm leading-7 text-slate-600 sm:text-base">
                                Trabalhamos para transformar necessidades em soluções
                                eficientes, combinando planeamento, conhecimento técnico,
                                responsabilidade e atenção aos detalhes em cada etapa do
                                projeto.
                            </p>

                            <p className="text-sm leading-7 text-slate-600 sm:text-base">
                                Nossa
                                propósito é proporcionar serviços com eficiência,
                                transparência e respeito ao meio ambiente,
                                destacando o trabalho colaborativo e o
                                desenvolvimento social através da educação e
                                formação de profissionais no setor da
                                construção civil e prestação de serviços.

                            </p>
                        </div>


                        {/* SMALL STATS */}
                        <div className="mt-9 grid grid-cols-3 divide-x divide-slate-200 border-y border-slate-200 py-6">
                            <MiniStat
                                value="150+"
                                label="Projetos"
                                color="text-[#00A8FF]"
                            />

                            <MiniStat
                                value="10+"
                                label="Experiência"
                                color="text-[#76D117]"
                            />

                            <MiniStat
                                value="24/7"
                                label="Suporte"
                                color="text-[#00A8FF]"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

/* =========================================
   FEATURE CARD
========================================= */

function FeatureCard({
    icon,
    title,
    desc,
    color,
}: {
    icon: React.ReactNode;
    title: string;
    desc: string;
    color: "blue" | "green";
}) {
    const blue = color === "blue";

    return (
        <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-slate-300 hover:shadow-md"
        >
            {/* hover glow */}
            <div
                className={`absolute -right-10 -top-10 h-24 w-24 rounded-full blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${blue ? "bg-[#00A8FF]/15" : "bg-[#76D117]/15"
                    }`}
            />

            <div className="relative flex gap-4">
                <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${blue
                        ? "bg-[#00A8FF]/10 text-[#00A8FF]"
                        : "bg-[#76D117]/15 text-[#63b510]"
                        }`}
                >
                    {React.cloneElement(icon as React.ReactElement, {

                    })}
                </div>

                <div>
                    <h4 className="text-sm font-bold text-slate-900">{title}</h4>

                    <p className="mt-1 text-xs leading-5 text-slate-500">{desc}</p>
                </div>
            </div>

            {/* bottom indicator */}
            <div
                className={`absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full ${blue ? "bg-[#00A8FF]" : "bg-[#76D117]"
                    }`}
            />
        </motion.div>
    );
}

/* =========================================
   MINI STAT
========================================= */

function MiniStat({
    value,
    label,
    color,
}: {
    value: string;
    label: string;
    color: string;
}) {
    return (
        <div className="px-4 text-center first:pl-0 last:pr-0">
            <div className={`text-xl font-black sm:text-2xl ${color}`}>{value}</div>

            <div className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:text-xs">
                {label}
            </div>
        </div>
    );
}