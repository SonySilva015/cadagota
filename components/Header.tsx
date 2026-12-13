'use client';
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '@/public/logo.png';
import Image from 'next/image';

const NAV_LINKS = [
    { href: '/', label: 'Início' },
    { href: 'sobre', label: 'Sobre Nós' },
    { href: 'catalogo', label: 'catalogo' },
    { href: '/#projetos', label: 'Projetos' },
    { href: 'contacto', label: 'Contactos' },
];

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? 'bg-[#0A0F1D]/95 backdrop-blur-md border-b border-slate-800/80 shadow-2xl py-3'
                : 'bg-transparent py-5'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                <Image
                    src={logo}
                    alt="CADA GOTA - Início"

                    width={120}
                    height={120}
                />

                {/* Nav Desktop */}
                <nav className="hidden lg:flex items-center gap-8">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-slate-200 hover:text-[#00A8FF] transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* CTA Desktop */}
                <div className="hidden sm:flex items-center gap-4">
                    <a
                        href="#orcamento"
                        className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#00A8FF] to-[#0B8BEE] text-white hover:shadow-lg hover:shadow-[#00A8FF]/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
                    >

                        <span>Solicitar Orçamento</span>
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white bg-slate-800/60 border border-slate-700/60"
                    aria-label="Toggle Navigation"
                >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Drawer */}
            {mobileMenuOpen && (
                <div className="lg:hidden bg-[#111827] border-b border-slate-800 px-4 pt-4 pb-6 space-y-3 mt-3">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-2 text-sm font-medium text-slate-200 hover:text-[#00A8FF]"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#orcamento"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block w-full text-center py-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#00A8FF] to-[#76D117] text-slate-950 mt-4"
                    >
                        Pedir Cotação Rápida
                    </a>
                </div>
            )}
        </header>
    );
}