"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ZoomIn, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import {
    GALLERY_ITEMS,
    GALLERY_CATEGORIES,
    type GalleryItem,
} from "@/data/gallary";

export default function Gallery() {
    const [activeFilter, setActiveFilter] = useState("todos");
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const filtered =
        activeFilter === "todos"
            ? GALLERY_ITEMS
            : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

    // Navegação com teclado
    useEffect(() => {
        if (lightboxIndex === null) return;

        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setLightboxIndex(null);
            if (e.key === "ArrowRight") {
                setLightboxIndex((i) => (i === null ? 0 : (i + 1) % filtered.length));
            }
            if (e.key === "ArrowLeft") {
                setLightboxIndex((i) =>
                    i === null ? 0 : (i - 1 + filtered.length) % filtered.length
                );
            }
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKey);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKey);
        };
    }, [lightboxIndex, filtered.length]);

    const openLightbox = (index: number) => setLightboxIndex(index);
    const closeLightbox = () => setLightboxIndex(null);
    const goNext = () =>
        setLightboxIndex((i) => (i === null ? 0 : (i + 1) % filtered.length));
    const goPrev = () =>
        setLightboxIndex((i) =>
            i === null ? 0 : (i - 1 + filtered.length) % filtered.length
        );

    const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

    return (
        <section id="galeria" className="bg-white py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                {/* Cabeçalho */}
                <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">

                        <h2 className="text-3xl font-black leading-tight text-slate-950 md:text-5xl">
                            <span className="bg-gradient-to-r from-[#00A8FF] to-[#76D117] bg-clip-text text-transparent">
                                obras em destaque
                            </span>
                        </h2>

                    </div>

                    {/* Filtros */}

                </div>

                {/* Grelha */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {filtered.map((item, idx) => (
                        <GalleryCard
                            key={item.id}
                            item={item}
                            onClick={() => openLightbox(idx)}
                        />
                    ))}
                </div>

                {/* Estado vazio */}
                {filtered.length === 0 && (
                    <p className="py-20 text-center text-slate-400">
                        Nenhum projeto nesta categoria.
                    </p>
                )}
            </div>

            {/* Lightbox */}
            {currentItem && (
                <Lightbox
                    item={currentItem}
                    onClose={closeLightbox}
                    onNext={goNext}
                    onPrev={goPrev}
                    hasMultiple={filtered.length > 1}
                />
            )}
        </section>
    );
}

/* ---------- CARD ---------- */

function GalleryCard({
    item,
    onClick,
}: {
    item: GalleryItem;
    onClick: () => void;
}) {
    return (
        <button
            onClick={onClick}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00A8FF]/40 hover:shadow-2xl"
        >
            <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Overlay gradiente */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />

            {/* Ícone zoom */}
            <div className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white/95 text-[#00A8FF] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <ZoomIn size={18} />
            </div>

            {/* Legenda */}
            <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="mb-2 inline-block rounded-full bg-[#76D117]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#76D117] backdrop-blur-sm">
                    {item.category}
                </span>

                <h3 className="text-base font-bold leading-snug text-white">
                    {item.title}
                </h3>

                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-300">
                    <MapPin size={12} className="text-[#00A8FF]" />
                    {item.location}
                </p>
            </div>
        </button>
    );
}

/* ---------- LIGHTBOX ---------- */

function Lightbox({
    item,
    onClose,
    onNext,
    onPrev,
    hasMultiple,
}: {
    item: GalleryItem;
    onClose: () => void;
    onNext: () => void;
    onPrev: () => void;
    hasMultiple: boolean;
}) {
    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-md animate-in fade-in duration-200"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={item.title}
        >
            {/* Botão fechar */}
            <button
                onClick={onClose}
                aria-label="Fechar"
                className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
            >
                <X size={22} />
            </button>

            {/* Navegação */}
            {hasMultiple && (
                <>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onPrev();
                        }}
                        aria-label="Anterior"
                        className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20 sm:left-6"
                    >
                        <ChevronLeft size={26} />
                    </button>

                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onNext();
                        }}
                        aria-label="Seguinte"
                        className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20 sm:right-6"
                    >
                        <ChevronRight size={26} />
                    </button>
                </>
            )}

            {/* Imagem + legenda */}
            <div
                className="relative w-full max-w-5xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-800 shadow-2xl">
                    <Image
                        src={item.src}
                        alt={item.title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                    />
                </div>

                <div className="mt-5 text-center">
                    <span className="mb-2 inline-block rounded-full bg-[#76D117]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#76D117]">
                        {item.category}
                    </span>

                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                        {item.title}
                    </h3>

                    <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-slate-400">
                        <MapPin size={14} className="text-[#00A8FF]" />
                        {item.location}
                    </p>
                </div>
            </div>
        </div>
    );
}