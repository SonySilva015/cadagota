'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { MapPin } from 'lucide-react';
import { IMAGES } from '../data/images';

const FILTERS = [
    { key: 'todos', label: 'Todos os Projetos' },
    { key: 'construcao', label: 'Construção Civil' },
    { key: 'hidraulica', label: 'Engenharia Hídrica' },
    { key: 'reformas', label: 'Remodelação' },
    { key: 'servicos', label: 'Serviços' },
];

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState('todos');

    const filteredProjects =
        activeFilter === 'todos'
            ? IMAGES.projects
            : IMAGES.projects.filter((p) => p.category === activeFilter);

    return (
        <section id="projetos" className="py-24 bg-[#161B26] relative border-t border-slate-700/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A8FF]/10 border border-[#00A8FF]/20 text-[#00A8FF] text-xs font-bold uppercase tracking-wider mb-3">
                            Portfólio Recente
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                            Obras Executadas com <span className="text-[#00A8FF]">Rigor</span>
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {FILTERS.map((filter) => (
                            <button
                                key={filter.key}
                                onClick={() => setActiveFilter(filter.key)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeFilter === filter.key
                                    ? 'bg-[#00A8FF] text-white shadow-lg shadow-[#00A8FF]/20'
                                    : 'bg-[#1F2532] text-slate-400 hover:bg-[#2A3140] hover:text-white border border-slate-700/60'
                                    }`}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project) => (
                        <div
                            key={project.id}
                            className="group rounded-2xl bg-[#1F2532] border border-slate-700/60 overflow-hidden shadow-md hover:shadow-xl hover:border-[#00A8FF]/40 transition-all duration-300"
                        >
                            <div className="h-64 overflow-hidden relative">
                                <Image
                                    src={project.img}
                                    fill
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />

                                {/* Sombra suave para legibilidade do texto */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                                {/* Categoria */}
                                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 text-[#00A8FF] border border-[#00A8FF]/30 backdrop-blur-md">
                                    {project.category}
                                </span>

                                {/* Título + Localização sobre a imagem */}
                                <div className="absolute bottom-0 left-0 right-0 p-5">
                                    <h3 className="text-lg font-bold text-white mb-1.5 drop-shadow-md">
                                        {project.title}
                                    </h3>
                                    <span className="flex items-center gap-1.5 text-xs font-medium text-slate-200 drop-shadow-md">
                                        <MapPin className="w-3.5 h-3.5 text-[#76D117]" /> {project.location}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}