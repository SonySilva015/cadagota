
export type Obra = {
    id: number;
    nome: string;
    categoria: string;
    descricao: string;
    preco: string;
    unidade: string;
    local: string;
    imagem: string;
    destaque?: boolean;
};

export const obras: Obra[] = [
    {
        id: 1,
        nome: "Construção Residencial",
        categoria: "Construção Civil",
        descricao:
            "Construção e execução de projetos residenciais com acompanhamento técnico.",
        preco: "Sob consulta",
        unidade: "Projeto",
        local: "Luanda",
        imagem: "/obras/residencial.jpg",
        destaque: true,
    },

    {
        id: 2,
        nome: "Instalação Hidráulica",
        categoria: "Hidráulica",
        descricao:
            "Execução de redes hidráulicas para espaços residenciais e comerciais.",
        preco: "18.000 Kz",
        unidade: "m²",
        local: "Luanda",
        imagem: "/obras/hidraulica.jpg",
    },

    {
        id: 3,
        nome: "Reabilitação de Edifícios",
        categoria: "Reabilitação",
        descricao:
            "Recuperação, remodelação e modernização de estruturas existentes.",
        preco: "Sob consulta",
        unidade: "Projeto",
        local: "Luanda",
        imagem: "/obras/reabilitacao.jpg",
    },

    {
        id: 4,
        nome: "Pavimentação",
        categoria: "Obras Exteriores",
        descricao:
            "Execução de pavimentos para áreas residenciais, comerciais e exteriores.",
        preco: "25.000 Kz",
        unidade: "m²",
        local: "Luanda",
        imagem: "/obras/pavimentacao.jpg",
    },

    {
        id: 5,
        nome: "Pintura e Acabamentos",
        categoria: "Acabamentos",
        descricao:
            "Pintura e acabamentos para interiores e exteriores.",
        preco: "8.500 Kz",
        unidade: "m²",
        local: "Luanda",
        imagem: "/obras/pintura.jpg",
    },

    {
        id: 6,
        nome: "Manutenção Predial",
        categoria: "Manutenção",
        descricao:
            "Manutenção preventiva e corretiva de edifícios e instalações.",
        preco: "Sob consulta",
        unidade: "Serviço",
        local: "Luanda",
        imagem: "/obras/manutencao.jpg",
    },
];

export const categorias = [
    "Todos",
    "Construção Civil",
    "Hidráulica",
    "Reabilitação",
    "Obras Exteriores",
    "Acabamentos",
    "Manutenção",
];
