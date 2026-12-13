"use client";

import React, { useEffect, useState, useRef } from "react";
import {
    Award,
    BriefcaseBusiness,
    HardHat,
    Users,
    ArrowUpRight,
} from "lucide-react";
import { motion, useInView } from "framer-motion";

type StatProps = {
    icon: React.ReactNode;
    value: number;
    suffix?: string;
    label: string;
    description: string;
    accent: "blue" | "green";
};

const stats: StatProps[] = [
    {
        icon: <BriefcaseBusiness className="h-6 w-6" />,
        value: 150,
        suffix: "+",
        label: "Obras & Projetos",
        description: "Projetos executados com compromisso e qualidade.",
        accent: "blue",
    },
    {
        icon: <Users className="h-6 w-6" />,
        value: 100,
        suffix: "%",
        label: "Clientes Satisfeitos",
        description: "Relacionamentos construídos com confiança.",
        accent: "green",
    },
    {
        icon: <HardHat className="h-6 w-6" />,
        value: 10,
        suffix: "+",
        label: "Anos de Experiência",
        description: "Experiência e conhecimento no setor.",
        accent: "blue",
    },
    {
        icon: <Award className="h-6 w-6" />,
        value: 24,
        suffix: "/7",
        label: "Apoio Técnico",
        description: "Suporte e acompanhamento quando necessário.",
        accent: "green",
    },
];

export default function Testimonials() {
    return (
        <section className="relative overflow-hidden bg-gray-300 py-20">
            {/* Elementos decorativos */}
            <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-[#00A8FF]/5 blur-3xl" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#76D117]/5 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                {/* Cabeçalho */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto mb-14 max-w-2xl text-center"
                >


                    <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
                        Experiência que se transforma em
                        <span className="text-[#00A8FF]"> resultados.</span>
                    </h2>

                    <p className="mt-4 text-base leading-7 text-slate-500 md:text-lg">
                        Cada projeto representa uma oportunidade de construir, transformar e
                        criar relações duradouras com os nossos clientes.
                    </p>
                </motion.div>

                {/* Grelha de Estatísticas */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat, index) => (
                        <Stat key={stat.label} {...stat} index={index} />
                    ))}
                </div>

                {/* Linha inferior animada */}
                <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mx-auto mt-14 h-px max-w-5xl origin-center bg-gradient-to-r from-transparent via-slate-200 to-transparent"
                />
            </div>
        </section>
    );
}

/* ================================
   CARD DE ESTATÍSTICA INTERATIVO
================================ */

function Stat({
    icon,
    value,
    suffix = "",
    label,
    description,
    accent,
    index,
}: StatProps & { index: number }) {
    const [count, setCount] = useState(0);
    const cardRef = useRef<HTMLDivElement>(null);

    // Deteta quando o card entra na vista da ecrã (viewport)
    const isInView = useInView(cardRef, { once: true, margin: "-50px" });

    useEffect(() => {
        if (!isInView) return;

        const duration = 2000; // Duração da contagem em ms (2 segundos)
        const startTime = performance.now();

        const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Função de desaceleração suave (easeOutCubic)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(easeOut * value);

            setCount(currentValue);

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                setCount(value);
            }
        };

        const timer = setTimeout(() => {
            requestAnimationFrame(animate);
        }, index * 150); // Efeito cascata entre os cartões

        return () => clearTimeout(timer);
    }, [isInView, value, index]);

    const isBlue = accent === "blue";

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
                duration: 0.55,
                delay: index * 0.1,
            }}
            whileHover={{ y: -8 }}
            className="group relative"
        >
            <div className="relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:border-slate-300 hover:shadow-xl">
                {/* Efeito Glow no fundo ao passar o cursor */}
                <div
                    className={`absolute -right-16 -top-16 h-32 w-32 rounded-full blur-3xl opacity-40 transition-opacity duration-300 group-hover:opacity-100 ${isBlue ? "bg-[#00A8FF]/20" : "bg-[#76D117]/20"
                        }`}
                />

                {/* Ícone e seta interativa */}
                <div className="relative flex items-start justify-between">
                    <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${isBlue
                            ? "bg-[#00A8FF]/10 text-[#00A8FF]"
                            : "bg-[#76D117]/10 text-[#76D117]"
                            }`}
                    >
                        {icon}
                    </div>

                    <ArrowUpRight className="h-5 w-5 text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-slate-500" />
                </div>

                {/* Contagem Numérica Interativa */}
                <div className="relative mt-7">
                    <div className="flex items-baseline">
                        <span className="text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
                            {count}
                        </span>

                        <span
                            className={`ml-1 text-2xl font-bold ${isBlue ? "text-[#00A8FF]" : "text-[#76D117]"
                                }`}
                        >
                            {suffix}
                        </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-slate-900">{label}</h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
                </div>

                {/* Barra inferior expandível no Hover */}
                <div
                    className={`absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 group-hover:w-full ${isBlue ? "bg-[#00A8FF]" : "bg-[#76D117]"
                        }`}
                />
            </div>
        </motion.div>
    );
}