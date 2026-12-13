'use client';
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle2 } from 'lucide-react';
import type { FormData } from '../types';

const INITIAL_FORM: FormData = {
    nome: '',
    telefone: '',
    email: '',
    servico: 'construcao',
    mensagem: '',
};

export default function Contact() {
    const [formData, setFormData] = useState<FormData>(INITIAL_FORM);
    const [formSubmitted, setFormSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormSubmitted(true);
        setTimeout(() => {
            setFormSubmitted(false);
            setFormData(INITIAL_FORM);
        }, 5000);
    };

    const update = (field: keyof FormData) => (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => setFormData({ ...formData, [field]: e.target.value });

    return (
        <section id="orcamento" className="py-24 bg-[#0A0F1D] relative border-t border-slate-800/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-12 gap-12 items-start">

                    <div className="lg:col-span-5 space-y-8" id="contacto">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A8FF]/10 border border-[#00A8FF]/20 text-[#00A8FF] text-xs font-bold uppercase tracking-wider">
                            Cotações & Apoio Técnico
                        </div>

                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                            Peça um orçamento detalhado sem compromisso.
                        </h2>

                        <p className="text-sm text-slate-300 leading-relaxed">
                            A nossa equipa técnica analisa a sua necessidade
                            específica para responder no prazo de 24 horas úteis.
                        </p>

                        <div className="space-y-6 pt-2">
                            <ContactItem
                                icon={<MapPin className="w-5 h-5" />}
                                title="Localização Central"
                                desc="Luena, Moxico — Rua principal do Sangondo, próximo aos Bambus."
                                accent="blue"
                            />
                            <ContactItem
                                icon={<Phone className="w-5 h-5" />}
                                title="Telefone / WhatsApp"
                                desc="+244 924 710 590"
                                accent="green"
                            />
                            <ContactItem
                                icon={<Mail className="w-5 h-5" />}
                                title="E-mail Institucional"
                                desc="cadagota25@gmail.com"
                                accent="blue"
                            />

                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        <div className="rounded-3xl bg-[#111827] border border-slate-800 p-8 sm:p-10 shadow-2xl">
                            <h3 className="text-2xl font-bold text-white mb-2">Formulário de Cotação</h3>
                            <p className="text-xs text-slate-400 mb-8">
                                Insira os seus dados e o tipo de serviço pretendido.
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <Field label="Seu Nome *">
                                        <input
                                            type="text"
                                            required
                                            value={formData.nome}
                                            onChange={update('nome')}
                                            placeholder="Ex: Manuel Silva"
                                            className={inputClass}
                                        />
                                    </Field>
                                    <Field label="Contacto Telefónico *">
                                        <input
                                            type="tel"
                                            required
                                            value={formData.telefone}
                                            onChange={update('telefone')}
                                            placeholder="+244 9XX XXX XXX"
                                            className={inputClass}
                                        />
                                    </Field>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-5">
                                    <Field label="E-mail *">
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={update('email')}
                                            placeholder="seuemail@exemplo.com"
                                            className={inputClass}
                                        />
                                    </Field>
                                    <Field label="Serviço Solicitado *">
                                        <select
                                            value={formData.servico}
                                            onChange={update('servico')}
                                            className={inputClass}
                                        >
                                            <option value="construcao">Construção Civil & Edificações</option>
                                            <option value="hidraulica">Canalização & Engenharia Hídrica</option>
                                            <option value="reformas">Reformas & Remodelações</option>
                                            <option value="eletrica">Instalações Elétricas & Sanitárias</option>
                                            <option value="manutencao">Manutenção de Infraestruturas</option>
                                            <option value="consultoria">Consultoria & Prestação de Serviços</option>
                                        </select>
                                    </Field>
                                </div>

                                <Field label="Detalhes do Projeto *">
                                    <textarea
                                        rows={4}
                                        required
                                        value={formData.mensagem}
                                        onChange={update('mensagem')}
                                        placeholder="Indique a localização da obra, dimensões estimadas ou especificações necessárias..."
                                        className={inputClass}
                                    />
                                </Field>

                                <button
                                    type="submit"
                                    className="w-full py-4 rounded-xl text-xs font-black uppercase tracking-wider bg-gradient-to-r from-[#00A8FF] to-[#76D117] text-slate-950 hover:opacity-95 transition-all shadow-lg flex items-center justify-center gap-2"
                                >
                                    <Send className="w-4 h-4" />
                                    <span>Enviar Pedido de Orçamento</span>
                                </button>
                            </form>

                            {formSubmitted && (
                                <div className="mt-4 p-4 rounded-xl bg-[#76D117]/20 border border-[#76D117] text-[#76D117] text-xs font-bold text-center flex items-center justify-center gap-2">
                                    <CheckCircle2 className="w-4 h-4" />
                                    <span>
                                        O seu pedido foi recebido com sucesso! Entraremos em contacto brevemente.
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

const inputClass =
    'w-full px-4 py-3 rounded-xl bg-[#0A0F1D] border border-slate-800 text-white text-sm focus:outline-none focus:border-[#00A8FF]';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                {label}
            </label>
            {children}
        </div>
    );
}

function ContactItem({
    icon, title, desc, accent,
}: {
    icon: React.ReactNode;
    title: string;
    desc: string;
    accent: 'blue' | 'green';
}) {
    const color = accent === 'blue' ? '#00A8FF' : '#76D117';
    return (
        <div className="flex items-start gap-4">
            <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                style={{
                    backgroundColor: `${color}1A`,
                    border: `1px solid ${color}4D`,
                    color,
                }}
            >
                {icon}
            </div>
            <div>
                <h4 className="text-sm font-bold text-white">{title}</h4>
                <p className="text-xs text-slate-400 mt-1">{desc}</p>
            </div>
        </div>
    );
}