"use client";

import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    CheckCircle2,
    HardHat,
    ShieldCheck,
    Target,
    Eye,
    Users,
    Award,

    Droplets,

} from "lucide-react";
import Header from "@/components/Header";
import fundo from "@/public/img/new:2.jpg";
import Gallery from "@/components/gallary";
import Footer from "@/components/footer";

export default function SobrePage() {
    return (
        <main className="min-h-screen bg-white text-slate-900">
            {/* HERO / CABEÇALHO */}
            <Header />
            <section className="relative min-h-[620px] overflow-hidden bg-slate-950">
                <div className="absolute inset-0">
                    <Image
                        src={fundo}
                        alt="Projetos de construção civil e gestão hídrica da Cadagota"
                        fill
                        priority
                        className="object-cover brightness-50"
                    />

                    <div className="absolute inset-0 bg-slate-950/50" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/85 to-slate-950/40" />
                </div>

                <div className="relative mx-auto flex min-h-[620px] max-w-7xl items-center px-6 py-20 lg:px-8">
                    <div className="max-w-3xl">

                        <h1 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-xl md:text-6xl">
                            Soluções integradas de Arquitetura   e Engenharia em {" "}
                            <span className="bg-gradient-to-r from-[#00A8FF] via-[#38BDF8] to-[#76D117] bg-clip-text text-transparent">
                                Cada Gota.
                            </span>
                        </h1>


                        <div className="mt-9 flex flex-wrap gap-4">
                            <Link
                                href="/contactos"
                                className="inline-flex items-center gap-2 rounded-full bg-[#00A8FF] px-7 py-3.5 font-bold text-white shadow-lg shadow-[#00A8FF]/25 transition hover:bg-[#0092DF]"
                            >
                                Fale connosco
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                href="/servicos"
                                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-7 py-3.5 font-bold text-slate-200 backdrop-blur transition hover:bg-slate-800"
                            >
                                Conheça os nossos serviços
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* INTRODUÇÃO / QUEM SOMOS */}
            <section className="py-24">
                <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-8">
                    <div>
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#00A8FF]">
                            Quem somos
                        </p>

                        <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-950 md:text-5xl">
                            Engenharia, construção e serviços com compromisso e excelência.
                        </h2>
                    </div>

                    <div className="space-y-6 text-lg leading-8 text-slate-600">
                        <p>
                            A <strong className="text-slate-900">CADA GOTA — Cooperconstrução Civil & Prestação de Serviços, Lda</strong> é uma empresa multidisciplinar dedicada a transformar desafios estruturais e ambientais em soluções eficientes.
                        </p>

                        <p>
                            Combinamos planeamento rigoroso, conhecimento técnico avançado e práticas sustentáveis para entregar desde infraestruturas civis até complexos sistemas de saneamento e gestão de água.
                        </p>

                        <p>
                            Acreditamos que a qualidade de uma obra começa na precisão do seu planeamento. Por isso, acompanhamos rigorosamente cada etapa, garantindo resultados duradouros que honram a confiança dos nossos clientes.
                        </p>
                    </div>
                </div>
            </section>

            {/* COMPROMISSO / DIFERENCIAL */}
            <section className="bg-slate-950 py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#76D117]">
                            O nosso compromisso
                        </p>

                        <h2 className="text-3xl font-black text-white md:text-5xl">
                            Mais do que construir, criamos valor sustentável.
                        </h2>

                        <p className="mt-6 text-lg leading-8 text-slate-400">
                            Trabalhamos com máxima transparência e responsabilidade técnica para oferecer soluções alinhadas com as exigências modernas de engenharia e preservação.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <Feature
                            icon={<ShieldCheck className="h-6 w-6 text-[#00A8FF]" />}
                            title="Qualidade & Rigor"
                            text="Padrões rigorosos de engenharia e controlo de qualidade em todas as fases."
                        />

                        <Feature
                            icon={<Droplets className="h-6 w-6 text-[#76D117]" />}
                            title="Sustentabilidade"
                            text="Foco na eficiência hídrica, gestão responsável e soluções ecológicas."
                        />

                        <Feature
                            icon={<HardHat className="h-6 w-6 text-[#00A8FF]" />}
                            title="Segurança Ativa"
                            text="Práticas rigorosas de segurança no trabalho para proteger a nossa equipa e o projeto."
                        />

                        <Feature
                            icon={<Users className="h-6 w-6 text-[#76D117]" />}
                            title="Transparência"
                            text="Relacionamento baseado na confiança mútua, cumprimento de prazos e ética."
                        />
                    </div>
                </div>
            </section>

            {/* MISSÃO, VISÃO E VALORES */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mb-14 max-w-2xl">
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#00A8FF]">
                            A nossa identidade
                        </p>

                        <h2 className="text-3xl font-black text-slate-950 md:text-5xl">
                            Princípios que sustentam a CADA GOTA.
                        </h2>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-3">
                        <InfoCard
                            icon={<Target className="h-7 w-7 text-[#00A8FF]" />}
                            title="Missão"
                            text="Com uma estratégia sólida e a colaboração de
profissionais qualificados, estamos
preparados para enfrentar os desafios do
mercado e contribuir para um futuro mais
sustentável, ao mesmo tempo em que
buscamos crescimento e sucesso para todos
os nossos cooperados e a nossa Região."
                        />

                        <InfoCard
                            icon={<Eye className="h-7 w-7 text-[#76D117]" />}
                            title="Visão"
                            text="Tornar-se uma referência no setor de
construção civil, fornecendo serviços
de qualidade com compromisso
ambiental e social.
Ser reconhecida no âmbito regional,
nacional e internacional, como uma
empresa de excelência na prestação de
serviços públicos."
                        />

                        <InfoCard
                            icon={<Award className="h-7 w-7 text-[#00A8FF]" />}
                            title="Valores"
                            text="Rigor técnico, sustentabilidade ambiental, integridade, segurança no trabalho, inovação contínua e foco total na satisfação do cliente."
                        />
                    </div>
                </div>
            </section>

            {/* O QUE FAZEMOS / SERVIÇOS */}
            <section className="bg-slate-50 py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
                        <div>
                            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#00A8FF]">
                                O que fazemos
                            </p>

                            <h2 className="text-3xl font-black leading-tight text-slate-950 md:text-5xl">
                                Especialidades adaptadas ao seu projeto.
                            </h2>

                            <p className="mt-6 text-lg leading-8 text-slate-600">
                                Oferecemos uma resposta integrada para necessidades residenciais, comerciais, industriais e de infraestrutura pública.
                            </p>


                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <ServiceItem
                                title="Construção Civil"
                                text="Execução, edificação e gestão completa de obras residenciais e comerciais."
                            />

                            <ServiceItem
                                title="Jardinagem e paisagismo"
                                text="Planeamento, execução e manutenção de jardins, sistemas de irrigação e elementos decorativos ao ar livre."
                            />

                            <ServiceItem
                                title="Soldadura e Montagem de Estruturas de Teto"
                                text="Recuperação de estruturas, renovação de interiores e manutenção predial."
                            />

                            <ServiceItem
                                title="Reparo de eletrodoméstico"
                                text="Assistência técnica especializada em manutenção e reparação de eletrodomésticos de diversas marcas."
                            />
                        </div>
                    </div>
                </div>
            </section>



            <section className="py-10">
                <Gallery />
            </section>


            {/* SEÇÃO CTA FINAL */}
            <section className="relative overflow-hidden bg-gradient-to-r from-[#00A8FF] to-[#0080FF] py-20 text-white">
                <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
                <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-[#76D117]/20 blur-2xl" />

                <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 lg:flex-row lg:items-center lg:px-8">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl font-black tracking-tight md:text-4xl">
                            Pronto para dar o primeiro passo no seu projeto?
                        </h2>

                        <p className="mt-4 text-lg leading-7 text-white/90">
                            Entre em contacto com os nossos engenheiros e técnicos para obter um diagnóstico e orçamento personalizado.
                        </p>
                    </div>

                    <Link
                        href="/contacto"
                        className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-slate-950 px-8 py-4 font-bold text-white transition hover:bg-slate-900 shadow-xl"
                    >
                        <span>Solicitar Orçamento</span>
                        <ArrowRight size={18} className="text-[#76D117]" />
                    </Link>
                </div>
            </section>
            <section className="">
                <Footer />
            </section>
        </main>
    );
}

/* COMPONENTES SECUNDÁRIOS */

function Feature({
    icon,
    title,
    text,
}: {
    icon: React.ReactNode;
    title: string;
    text: string;
}) {
    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-7 backdrop-blur-sm transition hover:-translate-y-1 hover:border-slate-700 hover:bg-slate-900">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 border border-slate-800">
                {icon}
            </div>

            <h3 className="text-xl font-bold text-white">{title}</h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-400">{text}</p>
        </div>
    );
}

function InfoCard({
    icon,
    title,
    text,
}: {
    icon: React.ReactNode;
    title: string;
    text: string;
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-[#00A8FF]/30 hover:shadow-xl">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00A8FF]/10">
                {icon}
            </div>

            <h3 className="text-2xl font-bold text-slate-950">{title}</h3>

            <p className="mt-4 leading-relaxed text-slate-600">{text}</p>
        </div>
    );
}

function ServiceItem({
    title,
    text,
}: {
    title: string;
    text: string;
}) {
    return (
        <div className="group rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-[#00A8FF] hover:shadow-lg">
            <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-[#76D117]">
                <CheckCircle2 size={20} />
            </div>

            <h3 className="text-xl font-bold text-slate-950 group-hover:text-[#00A8FF] transition-colors">
                {title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">{text}</p>
        </div>
    );
}

function Stat({
    icon,
    value,
    label,
}: {
    icon: React.ReactNode;
    value: string;
    label: string;
}) {
    return (
        <div className="p-4 rounded-2xl bg-white">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">
                {icon}
            </div>

            <div className="text-4xl font-black text-slate-950">{value}</div>

            <div className="mt-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                {label}
            </div>
        </div>
    );
}