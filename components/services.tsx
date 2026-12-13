'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronDown, CheckCircle2 } from 'lucide-react';
import { SERVICES, SERVICE_CATEGORIES } from '@/data/serviceP';

export default function ServicosPage() {
    const [activeCategory, setActiveCategory] = useState('Todos');
    const [expanded, setExpanded] = useState<string | null>(null);

    const filteredServices =
        activeCategory === 'Todos'
            ? SERVICES
            : SERVICES.filter((s) => s.category === activeCategory);

    const toggleExpand = (id: string) => {
        setExpanded((prev) => (prev === id ? null : id));
    };

    return (
        <main className="bg-[#161B26] min-h-screen">
            {/* Hero */}
            <section className=" pt-10 pb-5 border-b border-slate-700/60 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#00A8FF]/10 via-transparent to-transparent" />
                <div className="max-w-7xl mx-auto px-6 relative">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-white max-w-2xl">
                        <span className="text-[#00A8FF]">Nosso Serviços</span>
                    </h1>

                </div>
            </section>

            {/* Filtros + Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">


                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredServices.map((service) => {
                            const isOpen = expanded === service.id;
                            return (
                                <div
                                    key={service.id}
                                    className="group rounded-2xl bg-[#1F2532] border border-slate-700/60 overflow-hidden shadow-md hover:shadow-xl hover:border-[#00A8FF]/40 transition-all duration-300 flex flex-col"
                                >
                                    <div className="h-56 overflow-hidden relative shrink-0">
                                        <Image
                                            src={service.image}
                                            fill
                                            alt={service.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                                        <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 text-[#00A8FF] border border-[#00A8FF]/30 backdrop-blur-md">
                                            {service.category}
                                        </span>
                                        <h3 className="absolute bottom-4 left-5 right-5 text-lg font-bold text-white drop-shadow-md">
                                            {service.title}
                                        </h3>
                                    </div>

                                    <div className="p-6 flex flex-col flex-1">
                                        <p className="text-sm text-slate-400 leading-relaxed mb-4">
                                            {service.summary}
                                        </p>

                                        <button
                                            onClick={() => toggleExpand(service.id)}
                                            className="mt-auto flex items-center cursor-pointer justify-between text-xs font-bold text-[#00A8FF] hover:text-green-500 transition-colors pt-3 border-t border-slate-700/60"
                                        >
                                            {isOpen ? 'Ocultar detalhes' : 'Ver detalhes do serviço'}
                                            <ChevronDown
                                                className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''
                                                    }`}
                                            />
                                        </button>

                                        {isOpen && (
                                            <ul className="mt-4 space-y-3">
                                                {service.details.map((detail) => (
                                                    <li
                                                        key={detail.title}
                                                        className="flex gap-2.5 text-xs"
                                                    >
                                                        <CheckCircle2 className="w-4 h-4 text-[#76D117] shrink-0 mt-0.5" />
                                                        <div>
                                                            <span className="font-bold text-white">
                                                                {detail.title}
                                                            </span>
                                                            <p className="text-slate-400 mt-0.5">
                                                                {detail.description}
                                                            </p>
                                                        </div>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </main>
    );
}