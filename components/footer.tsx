import React from 'react';
import { Droplets } from 'lucide-react';
import logo from '@/public/logo.png';
import Image from 'next/image';


const COMPANY_LINKS = [
    { href: '#inicio', label: 'Início' },
    { href: '#sobre', label: 'Sobre Nós' },
    { href: '#servicos', label: 'Nossos Serviços' },
    { href: '#projetos', label: 'Projetos Executados' },
    { href: '#depoimentos', label: 'Depoimentos' },
];

const SERVICE_LINKS = [
    'Construção Civil',
    'Infraestrutura Hídrica',
    'Remodelação Predial',
    'Manutenção Contínua',
    'Consultoria Técnica',
];

export default function Footer() {
    return (
        <footer className="bg-[#050810] border-t border-slate-900 pt-16 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-900">

                    <div className="lg:col-span-2 space-y-4">

                        <p className="text-xs text-[#76D117] font-semibold">
                            <Image
                                src={logo}
                                alt="CADA GOTA - Início"

                                width={150}
                                height={150}
                            />
                        </p>
                        <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                            Rigor em edificações, eficiência em gestão de recursos hídricos e soluções
                            técnicas com garantia de qualidade.
                        </p>
                    </div>

                    <FooterColumn title="Empresa">
                        {COMPANY_LINKS.map((l) => (
                            <li key={l.href}>
                                <a href={l.href} className="hover:text-[#00A8FF]">{l.label}</a>
                            </li>
                        ))}
                    </FooterColumn>

                    <FooterColumn title="Serviços">
                        {SERVICE_LINKS.map((label) => (
                            <li key={label}>
                                <a href="#servicos" className="hover:text-[#76D117]">{label}</a>
                            </li>
                        ))}
                    </FooterColumn>

                    <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
                            Contacto Rápido
                        </h4>
                        <p className="text-xs text-slate-400 mb-2">Luanda, Angola</p>
                        <p className="text-xs text-[#00A8FF] mb-1">+244 924 710 590</p>
                        <p className="text-xs text-slate-400">cadagota25@gmail.com</p>
                    </div>

                </div>

                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
                    <p>
                        &copy; {new Date().getFullYear()} CADA GOTA - Prestação de
                        Serviços, Lda. Todos os direitos reservados.
                    </p>
                    <p className="flex items-center gap-1">
                        Engenharia e Sustentabilidade <Droplets className="w-3.5 h-3.5 text-[#00A8FF]" />
                    </p>
                </div>
            </div>
        </footer>
    );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">{title}</h4>
            <ul className="space-y-2 text-xs text-slate-400">{children}</ul>
        </div>
    );
}