"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import {
    Mail,
    Phone,
    MapPin,
    Clock,
    Send,
    CheckCircle2,
    Droplets,
    Building2,
} from "lucide-react";

import fundo from "@/public/fundo.jpeg";
import Footer from "@/components/footer";

export default function ContactosPage() {
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        // Simulação de envio do formulário
        setTimeout(() => {
            setLoading(false);
            setFormSubmitted(true);
        }, 1200);
    };

    return (
        <main className="min-h-screen bg-slate-50 text-slate-900">
            <Header />
            <section className="relative min-h-[480px] overflow-hidden border-b border-slate-800 bg-slate-950 py-20 text-white lg:py-28 flex items-center">
                {/* Imagem de Fundo */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src={fundo}
                        alt="Projetos e infraestruturas da Cadagota"
                        fill
                        priority
                        className="object-cover object-center opacity-30"
                    />
                    {/* Overlay Gradiente Escuro para Leitura */}
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/70 to-slate-950" />
                </div>

                {/* Glows de fundo com as cores da marca */}
                <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#00A8FF]/20 blur-3xl z-10" />
                <div className="pointer-events-none absolute -right-40 -bottom-40 h-96 w-96 rounded-full bg-[#76D117]/15 blur-3xl z-10" />

                <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8 w-full">
                    <div className="mx-auto max-w-3xl text-center">

                        <h1 className="text-4xl font-black tracking-tight sm:text-2xl md:text-3xl">
                            Estamos prontos para impulsionar o seu{" "}
                            <span className="bg-gradient-to-r from-[#00A8FF] via-[#38BDF8] to-[#76D117] bg-clip-text text-transparent">
                                próximo projeto.
                            </span>
                        </h1>

                        <p className="mt-6 text-lg leading-8 text-slate-300">
                            Entre em contacto com a equipa técnica da <strong>CADA GOTA</strong> para tirar dúvidas, solicitar um orçamento ou agendar uma reunião.
                        </p>
                    </div>
                </div>
            </section>

            {/* CONTEÚDO PRINCIPAL (FORMULÁRIO + INFO DE CONTACTO) */}
            <section className="py-20 lg:py-28">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">

                        {/* INFORMAÇÕES DE CONTACTO (5 Colunas) */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="space-y-8 lg:col-span-5"
                        >
                            <div>
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#00A8FF]">
                                    Canais de Atendimento
                                </span>
                                <h2 className="mt-2 text-3xl font-black text-slate-950">
                                    Informações de contacto direto.
                                </h2>
                                <p className="mt-4 leading-relaxed text-slate-600">
                                    Seja para consultoria de engenharia civil, saneamento ou serviços gerais, a nossa equipa está disponível para o atender.
                                </p>
                            </div>

                            {/* CARDS DE INFORMAÇÃO */}
                            <div className="space-y-4">
                                <ContactInfoCard
                                    icon={<MapPin className="h-6 w-6 text-[#00A8FF]" />}
                                    title="Endereço "
                                    text="Luena, Moxico"
                                    subtext="Atendimento presencial mediante agendamento"
                                />

                                <ContactInfoCard
                                    icon={<Phone className="h-6 w-6 text-[#76D117]" />}
                                    title="Telefone & WhatsApp"
                                    text="+244 924 710 590"
                                    subtext="Segunda a Sexta, das 08h às 17h"
                                    isLink
                                    href="tel:+244 924 710 590"
                                />

                                <ContactInfoCard
                                    icon={<Mail className="h-6 w-6 text-[#00A8FF]" />}
                                    title="Correio Eletrónico"
                                    text="cadagota25@gmail.com"
                                    subtext="Respondemos em menos de 24 horas úteis"
                                    isLink
                                    href="mailto:cadagota25@gmail.com"
                                />

                                <ContactInfoCard
                                    icon={<Clock className="h-6 w-6 text-[#76D117]" />}
                                    title="Horário de Funcionamento"
                                    text="Segunda a Sexta: 08:00 - 17:00"
                                    subtext="Sábado: 08:00 - 12:00"
                                />
                            </div>
                        </motion.div>

                        {/* FORMULÁRIO DE CONTACTO (7 Colunas) */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="lg:col-span-7"
                        >
                            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-10">
                                <div className="mb-8">
                                    <h3 className="text-2xl font-bold text-slate-950">
                                        Envie-nos uma mensagem
                                    </h3>
                                    <p className="mt-2 text-sm text-slate-600">
                                        Preencha o formulário abaixo e um dos nossos especialistas entrará em contacto brevemente.
                                    </p>
                                </div>

                                {formSubmitted ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="rounded-2xl border border-[#76D117]/30 bg-[#76D117]/10 p-8 text-center"
                                    >
                                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#76D117] text-white">
                                            <CheckCircle2 size={32} />
                                        </div>
                                        <h4 className="text-xl font-bold text-slate-950">
                                            Mensagem Enviada com Sucesso!
                                        </h4>
                                        <p className="mt-2 text-sm text-slate-600">
                                            Obrigado pelo seu contacto. A equipa da <strong>CADA GOTA</strong> irá analisar o seu pedido e responder o mais rápido possível.
                                        </p>
                                        <button
                                            onClick={() => setFormSubmitted(false)}
                                            className="mt-6 rounded-xl bg-slate-950 px-6 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800"
                                        >
                                            Enviar outra mensagem
                                        </button>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid gap-5 sm:grid-cols-2">
                                            <div>
                                                <label htmlFor="nome" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                                                    Nome Completo *
                                                </label>
                                                <input
                                                    type="text"
                                                    id="nome"
                                                    required
                                                    placeholder="Seu nome"
                                                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 transition focus:border-[#00A8FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00A8FF]/20"
                                                />
                                            </div>

                                            <div>
                                                <label htmlFor="telefone" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                                                    Telefone / WhatsApp *
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="telefone"
                                                    required
                                                    placeholder="+244 9XX XXX XXX"
                                                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 transition focus:border-[#00A8FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00A8FF]/20"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid gap-5 sm:grid-cols-2">
                                            <div>
                                                <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                                                    E-mail *
                                                </label>
                                                <input
                                                    type="email"
                                                    id="email"
                                                    required
                                                    placeholder="seu.email@gmail.com"
                                                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 transition focus:border-[#00A8FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00A8FF]/20"
                                                />
                                            </div>

                                            <div>
                                                <label htmlFor="servico" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                                                    Área de Interesse
                                                </label>
                                                <select
                                                    id="servico"
                                                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 transition focus:border-[#00A8FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00A8FF]/20"
                                                >
                                                    <option value="construcao">Construção Civil & Edificação</option>
                                                    <option value="hidrica">Gestão Hídrica & Saneamento</option>
                                                    <option value="reabilitacao">Reabilitação & Remodelação</option>
                                                    <option value="outros">Prestação de Serviços Gerais</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label htmlFor="mensagem" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                                                Mensagem / Detalhes do Projeto *
                                            </label>
                                            <textarea
                                                id="mensagem"
                                                required
                                                rows={4}
                                                placeholder="Descreva brevemente o que precisa..."
                                                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 transition focus:border-[#00A8FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00A8FF]/20"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#00A8FF] px-8 py-4 font-bold text-white shadow-lg shadow-[#00A8FF]/25 transition hover:bg-[#0092DF] disabled:opacity-70"
                                        >
                                            {loading ? (
                                                <span>A enviar mensagem...</span>
                                            ) : (
                                                <>
                                                    <span>Enviar Mensagem</span>
                                                    <Send size={18} />
                                                </>
                                            )}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* SEÇÃO DO MAPA INTERATIVO */}
            <section className="relative border-t border-slate-200 bg-white py-20">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mb-12 text-center">
                        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-600">
                            <Building2 className="h-3.5 w-3.5 text-[#00A8FF]" />
                            Onde Estamos
                        </span>
                        <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-4xl">
                            Nossa Localização no Luena
                        </h2>
                        <p className="mt-2 text-slate-600">
                            Venha visitar-nos ou encontre-nos facilmente no mapa abaixo.
                        </p>
                    </div>

                    {/* CONTAINER DO MAPA */}
                    <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-2xl shadow-slate-200">
                        <iframe
                            title="Localização CADA GOTA"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126154.3807208118!2d13.1884488!3d-8.8383333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1a51f15cdc8d2c7d%3A0x839d3753cfc5c50c!2sLuanda%2C%20Angola!5e0!3m2!1spt-PT!2sao!4v1710000000000!5m2!1spt-PT!2sao"
                            width="100%"
                            height="480"
                            style={{ border: 0 }}
                            allowFullScreen={false}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="w-full grayscale transition-all duration-500 hover:grayscale-0"
                        />
                    </div>
                </div>
            </section>
            <section className="">
                <Footer />
            </section>
        </main>
    );
}

/* COMPONENTE SECUNDÁRIO PARA CARDS DE INFORMAÇÃO */

function ContactInfoCard({
    icon,
    title,
    text,
    subtext,
    isLink = false,
    href = "#",
}: {
    icon: React.ReactNode;
    title: string;
    text: string;
    subtext: string;
    isLink?: boolean;
    href?: string;
}) {
    const Content = (
        <div className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#00A8FF]/40 hover:shadow-md">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-50 transition group-hover:scale-105">
                {icon}
            </div>

            <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {title}
                </h4>
                <p className="mt-1 text-base font-bold text-slate-950 group-hover:text-[#00A8FF] transition-colors">
                    {text}
                </p>
                <p className="mt-1 text-xs text-slate-500">{subtext}</p>
            </div>
        </div>
    );

    if (isLink) {
        return (
            <a href={href} className="block">
                {Content}
            </a>
        );
    }

    return Content;
}