import Image from "next/image";
import Link from "next/link";
import logo from "@/public/fundo.jpeg"

export default function Hero() {
    return (
        <section className="relative min-h-screen overflow-hidden pt-15 bg-[#071923] text-white">

            {/* =====================================================
          IMAGEM DE FUNDO
      ====================================================== */}
            <Image
                src={logo}
                alt="Construção civil - CADA GOTA"
                fill
                priority
                className="object-cover object-center"
            />

            {/* Overlay geral */}
            <div className="absolute inset-0 bg-black/25" />

            {/* Overlay mais forte no lado esquerdo */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#031923]/95 via-[#062b3b]/80 to-transparent" />

            {/* Gradiente inferior */}
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/50 to-transparent" />

            {/* =====================================================
          CONTEÚDO
      ====================================================== */}
            <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-6 lg:px-8">

                {/* ===================================================
            NAVBAR
        ==================================================== */}


                {/* ===================================================
            HERO CONTENT
        ==================================================== */}
                <div className="flex flex-1 items-center pb-20 pt-16">

                    <div className="max-w-[680px]">

                        {/* Categoria */}


                        {/* Título */}
                        <h1 className="text-5xl font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-6xl md:text-7xl lg:text-[78px]">

                            Cada projecto

                            <span className="block text-[#2998d5]">
                                começa com
                            </span>

                            <span className="block text-[#78d51b]">
                                uma Gota.
                            </span>

                        </h1>

                        {/* Descrição */}
                        <p className="mt-7 max-w-[590px] text-base leading-7 text-white/80 sm:text-lg">
                            Soluções profissionais em construção civil, prestação de
                            serviços e desenvolvimento de projectos, com compromisso,
                            qualidade e excelência em cada etapa.
                        </p>

                        {/* CTA */}
                        <div className="mt-9 flex flex-wrap items-center gap-5">

                            <Link
                                href="/contactos"
                                className="group inline-flex items-center gap-4 rounded-full bg-[#2998d5] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#218bc5]"
                            >
                                Solicitar orçamento

                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                                    →
                                </span>
                            </Link>

                            <Link
                                href="/servicos"
                                className="group inline-flex items-center gap-3 text-sm font-semibold text-white transition"
                            >
                                Conheça os nossos serviços

                                <span className="transition-transform duration-300 group-hover:translate-x-1">
                                    →
                                </span>
                            </Link>

                        </div>

                    </div>

                </div>

            </div>
            <div className="absolute bottom-0 left-0 h-[5px] w-full bg-gradient-to-r from-[#2998d5] via-[#2998d5] to-[#78d51b]" />

        </section>
    );
}