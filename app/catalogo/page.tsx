
"use client";

import { useMemo, useState } from "react";
import Hero from "@/components/heroService";
import Image from "next/image";

import {
    Search,
    SlidersHorizontal,
    MapPin,
    ArrowUpRight,
    MessageCircle,
    X,
    Check,
} from "lucide-react";
import Header from "@/components/Header";

import { motion, AnimatePresence } from "framer-motion";

import { obras, categorias, type Obra } from "@/data/obras";

export default function CatalogoPrecos() {
    const [categoria, setCategoria] = useState("Todos");
    const [pesquisa, setPesquisa] = useState("");
    const [selecionada, setSelecionada] = useState<Obra | null>(null);

    const resultados = useMemo(() => {
        return obras.filter((obra) => {
            const categoriaOk =
                categoria === "Todos" || obra.categoria === categoria;

            const termo = pesquisa.toLowerCase().trim();

            const pesquisaOk =
                termo === "" ||
                obra.nome.toLowerCase().includes(termo) ||
                obra.categoria.toLowerCase().includes(termo) ||
                obra.descricao.toLowerCase().includes(termo);

            return categoriaOk && pesquisaOk;
        });
    }, [categoria, pesquisa]);

    return (
        <main className="min-h-screen bg-[#F7F8FA] text-slate-900">

            <Header />
            <Hero />
            <section className="border-b border-slate-200 mt-20 bg-white">
                <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

                    <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">

                        {/* TEXTO */}

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="max-w-2xl"
                        >

                            {/* BRAND */}



                            {/* TITULO */}

                            <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                                Catálogo de preços
                            </h1>

                            <p className="mt-5 max-w-xl text-base leading-7 text-slate-500">
                                Consulte os nossos principais serviços, soluções e
                                referências de preços para projetos de construção civil.
                            </p>

                        </motion.div>

                        {/* PESQUISA */}

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="w-full lg:max-w-sm"
                        >

                            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                                Procurar serviço
                            </label>

                            <div className="relative">

                                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                                <input
                                    type="text"
                                    value={pesquisa}
                                    onChange={(e) => setPesquisa(e.target.value)}
                                    placeholder="Ex.: pintura, hidráulica..."
                                    className="
                    h-13 w-full rounded-xl
                    border border-slate-200
                    bg-white
                    pl-12 pr-4
                    text-sm text-slate-900
                    outline-none
                    shadow-sm
                    transition
                    placeholder:text-slate-400
                    focus:border-[#00A8FF]
                    focus:ring-4
                    focus:ring-[#00A8FF]/10
                  "
                                />

                                {pesquisa && (
                                    <button
                                        type="button"
                                        onClick={() => setPesquisa("")}
                                        className="
                      absolute right-3 top-1/2
                      flex h-8 w-8
                      -translate-y-1/2
                      items-center justify-center
                      rounded-lg
                      text-slate-400
                      transition
                      hover:bg-slate-100
                      hover:text-slate-700
                    "
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                )}

                            </div>

                        </motion.div>

                    </div>

                </div>
            </section>


            {/* =====================================================
          FILTROS
      ===================================================== */}

            <section className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">

                    <div className="flex items-center gap-3 overflow-x-auto py-4">

                        <SlidersHorizontal className="h-4 w-4 shrink-0 text-slate-400" />

                        {categorias.map((item) => {

                            const ativo = categoria === item;

                            return (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => setCategoria(item)}
                                    className={`
shrink - 0 rounded - full
px - 5 py - 2.5
text - sm font - semibold
transition - all
                    ${ativo
                                            ? "bg-slate-950 text-white shadow-sm"
                                            : "border border-slate-200 bg-white text-slate-500 hover:border-slate-400 hover:text-slate-900"
                                        }
`}
                                >
                                    {item}
                                </button>
                            );
                        })}

                    </div>

                </div>
            </section>


            {/* =====================================================
          CATÁLOGO
      ===================================================== */}

            <section className="py-16">

                <div className="mx-auto max-w-7xl px-6 lg:px-8">

                    {/* CABEÇALHO */}

                    <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

                        <div>

                            <p className="text-sm text-slate-500">
                                {resultados.length}{" "}
                                {resultados.length === 1
                                    ? "serviço disponível"
                                    : "serviços disponíveis"}
                            </p>

                            <h2 className="mt-1 text-2xl font-bold text-slate-950">
                                Serviços e soluções
                            </h2>

                        </div>

                        {(pesquisa || categoria !== "Todos") && (
                            <button
                                type="button"
                                onClick={() => {
                                    setPesquisa("");
                                    setCategoria("Todos");
                                }}
                                className="
                  inline-flex items-center gap-2
                  self-start
                  rounded-lg
                  border border-slate-200
                  bg-white
                  px-4 py-2
                  text-xs font-bold
                  text-slate-600
                  transition
                  hover:border-slate-300
                  hover:text-slate-950
                  sm:self-auto
                "
                            >
                                <X className="h-3.5 w-3.5" />
                                Limpar filtros
                            </button>
                        )}

                    </div>


                    {/* RESULTADOS */}

                    {resultados.length > 0 ? (

                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                            <AnimatePresence mode="popLayout">

                                {resultados.map((obra, index) => (

                                    <PriceCard
                                        key={obra.id}
                                        obra={obra}
                                        index={index}
                                        onDetails={() => setSelecionada(obra)}
                                    />

                                ))}

                            </AnimatePresence>

                        </div>

                    ) : (

                        /* ESTADO VAZIO */

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="
                flex min-h-[350px]
                flex-col items-center
                justify-center
                rounded-3xl
                border border-dashed
                border-slate-300
                bg-white
                px-6
                text-center
              "
                        >

                            <div className="
                flex h-16 w-16
                items-center justify-center
                rounded-2xl
                bg-slate-100
                text-slate-400
              ">
                                <Search className="h-7 w-7" />
                            </div>

                            <h3 className="mt-5 text-lg font-bold text-slate-950">
                                Nenhum serviço encontrado
                            </h3>

                            <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                                Não encontramos serviços correspondentes à sua pesquisa.
                                Experimente outro termo ou remova os filtros.
                            </p>

                            <button
                                type="button"
                                onClick={() => {
                                    setPesquisa("");
                                    setCategoria("Todos");
                                }}
                                className="
                  mt-6
                  rounded-xl
                  bg-slate-950
                  px-5 py-3
                  text-sm font-bold
                  text-white
                  transition
                  hover:bg-slate-800
                "
                            >
                                Ver todos os serviços
                            </button>

                        </motion.div>

                    )}

                </div>

            </section>


            {/* =====================================================
          CTA
      ===================================================== */}

            <section className="border-t border-slate-200 bg-white py-20">

                <div className="mx-auto max-w-4xl px-6 text-center">

                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#00A8FF]">
                        Precisa de um orçamento?
                    </p>

                    <h2 className="mt-3 text-3xl font-black text-slate-950 sm:text-4xl">
                        O seu projeto começa com uma conversa.
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
                        Os valores apresentados são referências. O orçamento final
                        pode variar de acordo com dimensão, materiais, localização,
                        especificações técnicas e condições do projeto.
                    </p>

                    <a
                        href="https://wa.me/"
                        target="_blank"
                        rel="noreferrer"
                        className="
              mt-8 inline-flex
              items-center gap-2
              rounded-xl
              bg-[#76D117]
              px-7 py-4
              text-sm font-bold
              text-slate-950
              shadow-lg
              shadow-[#76D117]/20
              transition
              hover:-translate-y-0.5
              hover:bg-[#8BEA2B]
            "
                    >
                        <MessageCircle className="h-5 w-5" />
                        Solicitar orçamento
                    </a>

                </div>

            </section>


            {/* =====================================================
          MODAL
      ===================================================== */}

            <AnimatePresence>

                {selecionada && (

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelecionada(null)}
                        className="
              fixed inset-0 z-50
              flex items-center justify-center
              bg-slate-950/60
              p-4
              backdrop-blur-sm
            "
                    >

                        <motion.div
                            initial={{
                                opacity: 0,
                                scale: 0.96,
                                y: 20,
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                scale: 0.96,
                                y: 20,
                            }}
                            transition={{
                                duration: 0.25,
                            }}
                            onClick={(e) => e.stopPropagation()}
                            className="
                relative
                max-h-[90vh]
                w-full max-w-2xl
                overflow-y-auto
                rounded-3xl
                bg-white
                shadow-2xl
              "
                        >

                            {/* FECHAR */}

                            <button
                                type="button"
                                onClick={() => setSelecionada(null)}
                                className="
                  absolute right-4 top-4 z-10
                  flex h-10 w-10
                  items-center justify-center
                  rounded-full
                  bg-white/90
                  text-slate-700
                  shadow-lg
                  backdrop-blur
                  transition
                  hover:bg-white
                  hover:text-slate-950
                "
                            >
                                <X className="h-5 w-5" />
                            </button>


                            {/* IMAGEM */}

                            <div className="relative h-72">

                                <Image
                                    src={selecionada.imagem}
                                    alt={selecionada.nome}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 672px"
                                />

                                <div className="
                  absolute inset-0
                  bg-gradient-to-t
                  from-black/70
                  via-black/20
                  to-transparent
                " />

                                <div className="absolute bottom-5 left-6 right-6">

                                    <p className="
                    text-xs
                    font-bold
                    uppercase
                    tracking-wider
                    text-white/70
                  ">
                                        {selecionada.categoria}
                                    </p>

                                    <h2 className="
                    mt-1
                    text-2xl
                    font-black
                    text-white
                    sm:text-3xl
                  ">
                                        {selecionada.nome}
                                    </h2>

                                </div>

                            </div>


                            {/* CONTEÚDO */}

                            <div className="p-6 sm:p-7">

                                <p className="
                  leading-7
                  text-slate-500
                ">
                                    {selecionada.descricao}
                                </p>


                                {/* INFORMAÇÕES */}

                                <div className="mt-6 grid grid-cols-2 gap-3">

                                    <Info
                                        label="Preço"
                                        value={selecionada.preco}
                                    />

                                    <Info
                                        label="Unidade"
                                        value={selecionada.unidade}
                                    />

                                    <Info
                                        label="Local"
                                        value={selecionada.local}
                                    />

                                    <Info
                                        label="Disponibilidade"
                                        value="Sob consulta"
                                    />

                                </div>


                                {/* ORÇAMENTO */}

                                <a
                                    href={`https://wa.me/?text=${encodeURIComponent(
                                        `Olá, gostaria de solicitar um orçamento para ${selecionada.nome}.`
                                    )}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="
                    mt-6
                    flex
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-[#76D117]
                    px-6 py-4
                    text-sm
                    font-bold
                    text-slate-950
                    transition
                    hover:bg-[#8BEA2B]
                  "
                                >
                                    <MessageCircle className="h-5 w-5" />
                                    Solicitar orçamento
                                </a>

                            </div>

                        </motion.div>

                    </motion.div>

                )}

            </AnimatePresence>

        </main>
    );
}


/* ============================================================
   PRICE CARD
============================================================ */

function PriceCard({
    obra,
    index,
    onDetails,
}: {
    obra: Obra;
    index: number;
    onDetails: () => void;
}) {
    return (
        <motion.article
            layout
            initial={{
                opacity: 0,
                y: 25,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            exit={{
                opacity: 0,
                scale: 0.95,
            }}
            transition={{
                duration: 0.4,
                delay: index * 0.05,
            }}
            whileHover={{
                y: -5,
            }}
            className="
        group
        overflow-hidden
        rounded-2xl
        border border-slate-200
        bg-white
        shadow-sm
        transition
        hover:border-slate-300
        hover:shadow-xl
      "
        >

            {/* =====================================================
          IMAGE
      ===================================================== */}

            <div className="relative h-52 overflow-hidden">

                <Image
                    src={obra.imagem}
                    alt={obra.nome}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="
            object-cover
            transition-transform
            duration-700
            group-hover:scale-105
          "
                />

                <div className="
          absolute inset-0
          bg-gradient-to-t
          from-black/50
          via-black/10
          to-transparent
        " />


                {/* CATEGORIA */}

                <span className="
          absolute left-4 top-4
          rounded-full
          bg-white/95
          px-3 py-1.5
          text-[11px]
          font-bold
          text-slate-800
          shadow-sm
          backdrop-blur
        ">
                    {obra.categoria}
                </span>


                {/* DESTAQUE */}

                {obra.destaque && (
                    <span className="
            absolute right-4 top-4
            rounded-full
            bg-[#76D117]
            px-3 py-1.5
            text-[11px]
            font-black
            text-slate-950
            shadow-sm
          ">
                        DESTAQUE
                    </span>
                )}


                {/* LOCAL */}

                <div className="
          absolute
          bottom-4
          left-4
          flex
          items-center
          gap-1.5
          text-xs
          font-medium
          text-white
        ">
                    <MapPin className="h-3.5 w-3.5" />
                    {obra.local}
                </div>

            </div>


            {/* =====================================================
          BODY
      ===================================================== */}

            <div className="p-5">

                <div className="flex items-start justify-between gap-3">

                    <div>

                        <p className="
              text-[10px]
              font-bold
              uppercase
              tracking-wider
              text-slate-400
            ">
                            Serviço
                        </p>

                        <h3 className="
              mt-1
              text-lg
              font-bold
              text-slate-950
            ">
                            {obra.nome}
                        </h3>

                    </div>

                    <ArrowUpRight
                        className="
              h-5 w-5
              shrink-0
              text-slate-300
              transition
              group-hover:-translate-y-1
              group-hover:translate-x-1
              group-hover:text-[#00A8FF]
            "
                    />

                </div>


                {/* DESCRIÇÃO */}

                <p className="
          mt-3
          line-clamp-2
          text-sm
          leading-6
          text-slate-500
        ">
                    {obra.descricao}
                </p>


                {/* =================================================
            PRICE LABEL
        ================================================= */}

                <div className="
          relative
          mt-5
          overflow-hidden
          rounded-xl
          border
          border-slate-200
          bg-[#F8FAFC]
        ">

                    {/* MARCA LATERAL */}

                    <div className="
            absolute
            left-0
            top-0
            h-full
            w-1
            bg-[#00A8FF]
          " />


                    <div className="
            flex
            items-end
            justify-between
            gap-3
            p-4
            pl-5
          ">

                        <div>

                            <p className="
                text-[10px]
                font-bold
                uppercase
                tracking-[0.16em]
                text-slate-400
              ">
                                Preço indicativo
                            </p>

                            <p className="
                mt-1
                text-2xl
                font-black
                tracking-tight
                text-slate-950
              ">
                                {obra.preco}
                            </p>

                        </div>

                        <div className="
              shrink-0
              pb-1
              text-xs
              font-medium
              text-slate-400
            ">
                            / {obra.unidade}
                        </div>

                    </div>

                </div>


                {/* =================================================
            FOOTER
        ================================================= */}

                <div className="
          mt-4
          flex
          items-center
          justify-between
          gap-3
        ">

                    <button
                        type="button"
                        onClick={onDetails}
                        className="
              flex
              items-center
              gap-2
              text-sm
              font-bold
              text-slate-700
              transition
              hover:text-[#00A8FF]
            "
                    >
                        Ver detalhes

                        <ArrowUpRight className="h-4 w-4" />
                    </button>


                    <a
                        href={`https://wa.me/?text=${encodeURIComponent(
                            `Olá, gostaria de informações sobre ${obra.nome}.`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="
              flex
              items-center
              gap-1.5
              rounded-lg
              bg-[#76D117]
              px-3 py-2
              text-xs
              font-bold
              text-slate-950
              transition
              hover:bg-[#8BEA2B]
            "
                    >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Orçamento
                    </a>

                </div>

            </div>

        </motion.article>
    );
}


/* ============================================================
   INFO
============================================================ */

function Info({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div className="
      rounded-xl
      border
      border-slate-200
      bg-slate-50
      p-4
    ">

            <p className="
        text-[10px]
        font-bold
        uppercase
        tracking-wider
        text-slate-400
      ">
                {label}
            </p>

            <div className="
        mt-1
        flex
        items-center
        gap-1.5
      ">

                <Check className="h-4 w-4 text-[#76D117]" />

                <p className="
          text-sm
          font-bold
          text-slate-900
        ">
                    {value}
                </p>

            </div>

        </div>
    );
}
