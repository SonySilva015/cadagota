import { StaticImageData } from 'next/image';
import img2 from '@/public/img/5.jpeg'
import img1 from '@/public/img/alva1.png'
import img3 from '@/public/img/new__4.jpg'
import img4 from '@/public/img/new_3.jpg'
import img5 from '@/public/img/manuEle.png'
import img6 from '@/public/img/pint1.jpeg'
import img7 from '@/public/img/jard1.png'
import img8 from '@/public/img/sold1.png'

export interface ServiceDetail {
    title: string;
    description: string;
}

export interface Service {
    id: string;
    slug: string;
    title: string;
    category: string;
    image: StaticImageData;
    summary: string;
    details: ServiceDetail[];
}

export const SERVICES: Service[] = [
    {
        id: 'alvenaria',
        slug: 'alvenaria',
        title: 'Alvenaria',
        category: 'Construção Civil',
        image: img1,
        summary:
            'Execução completa de obras de alvenaria estrutural, reformas e acabamentos com qualidade e durabilidade.',
        details: [
            {
                title: 'Obras de Alvenaria Estrutural',
                description: 'Construção de paredes e muros.',
            },
            {
                title: 'Reforma de Estruturas Existentes',
                description: 'Demolição e reconstrução de paredes.',
            },
            {
                title: 'Instalação de Revestimentos Cerâmicos',
                description: 'Blocos, tijolos e pedras.',
            },
            {
                title: 'Construção de Fundamentos e Lajes',
                description: 'Fundações e lajes com padrão técnico exigido.',
            },
            {
                title: 'Acabamentos em Alvenaria',
                description: 'Reboque, emassamento, pintura e impermeabilização de paredes.',
            },
        ],
    },
    {
        id: 'drywall',
        slug: 'drywall',
        title: 'Drywall',
        category: 'Construção Civil',
        image: img2,
        summary:
            'Instalação de paredes, tetos rebaixados e divisórias em drywall com isolamento e acabamento profissional.',
        details: [
            {
                title: 'Instalação de Paredes e Divisórias',
                description: 'Divisórias em drywall e tetos rebaixados.',
            },
            {
                title: 'Isolamento Acústico e Térmico',
                description: 'Aplicação de lã de vidro ou fibras.',
            },
            {
                title: 'Acabamentos em Drywall',
                description: 'Massagem, pintura e instalação de painéis decorativos.',
            },
            {
                title: 'Reformas e Modificações Estruturais',
                description: 'Remoção e substituição de estruturas existentes.',
            },
        ],
    },
    {
        id: 'canalizacao',
        slug: 'canalizacao',
        title: 'Canalização',
        category: 'Engenharia Hídrica',
        image: img3,
        summary:
            'Instalação, manutenção e reparação de sistemas de água, esgoto e aquecimento residenciais e comerciais.',
        details: [
            {
                title: 'Instalação de Sistemas de Água',
                description: 'Redes de água fria e quente, torneiras, chuveiros, sanitários e pias.',
            },
            {
                title: 'Manutenção e Reparação de Tubulações',
                description: 'Conserto de vazamentos e desentupimento de esgotos.',
            },
            {
                title: 'Instalação de Sistemas de Esgoto',
                description: 'Rede de esgoto sanitário e sistemas de drenagem.',
            },
            {
                title: 'Instalação de Aquecedores',
                description: 'Aquecedores a gás e aquecedores elétricos.',
            },
            {
                title: 'Consultoria em Sistemas de Reúso de Água',
                description: 'Soluções sustentáveis para aproveitamento de água.',
            },
        ],
    },
    {
        id: 'eletricidade',
        slug: 'eletricidade',
        title: 'Eletricidade',
        category: 'Engenharia Elétrica',
        image: img4,
        summary:
            'Instalações elétricas residenciais e comerciais, automação e sistemas de energia solar com segurança e eficiência.',
        details: [
            {
                title: 'Instalação Elétrica',
                description: 'Redes elétricas residenciais e comerciais, pontos de iluminação e tomadas.',
            },
            {
                title: 'Manutenção Elétrica',
                description: 'Reparo de circuitos elétricos e substituição de fiação danificada.',
            },
            {
                title: 'Quadros de Distribuição',
                description: 'Montagem e instalação de quadros de distribuição.',
            },
            {
                title: 'Sistemas de Proteção',
                description: 'Disjuntores, fusíveis e sistemas de aterramento.',
            },
            {
                title: 'Automação Residencial',
                description: 'Controlo remoto para iluminação, climatização e sensores de movimento.',
            },
            {
                title: 'Instalação de Painéis Solares',
                description: 'Sistemas fotovoltaicos completos.',
            },
        ],
    },
    {
        id: 'reparo-eletrodomesticos',
        slug: 'reparo-eletrodomesticos',
        title: 'Reparo de Eletrodomésticos',
        category: 'Serviços',
        image: img5,
        summary:
            'Assistência técnica especializada em manutenção e reparação de eletrodomésticos de diversas marcas.',
        details: [
            {
                title: 'Conserto de Refrigeradores',
                description: 'Troca de peças e manutenção do sistema de refrigeração.',
            },
            {
                title: 'Manutenção de Máquinas de Lavar',
                description: 'Conserto de bombas, mangueiras e painel eletrônico.',
            },
            {
                title: 'Reparo de Micro-ondas',
                description: 'Acondicionamento de componentes internos e troca de fusíveis.',
            },
            {
                title: 'Conserto de Fogões e Fornos',
                description: 'Reparação de queimadores e manutenção de sistemas de ignição.',
            },
            {
                title: 'Eletricidade em Eletrodomésticos',
                description: 'Diagnóstico e reparação de problemas elétricos.',
            },
            {
                title: 'Eletrodomésticos Portáteis',
                description: 'Conserto de liquidificadores, batedeiras e outros aparelhos.',
            },
        ],
    },
    {
        id: 'pintura-estucagem',
        slug: 'pintura-e-estucagem',
        title: 'Pintura e Estucagem',
        category: 'Remodelação',
        image: img6,
        summary:
            'Pintura decorativa, estucagem e restauro de superfícies com acabamento profissional e consultoria de cores.',
        details: [
            {
                title: 'Pintura Interna e Externa',
                description: 'Aplicação de tinta acrílica, esmalte, látex e tinta epóxi.',
            },
            {
                title: 'Pintura Decorativa',
                description: 'Murais, texturização de paredes, efeito de esponja e grafismos.',
            },
            {
                title: 'Estucagem',
                description: 'Estucagem de paredes e tetos com acabamentos lisos ou texturizados.',
            },
            {
                title: 'Restauro de Superfícies',
                description: 'Restauração de pinturas danificadas em paredes e tetos.',
            },
            {
                title: 'Preparação de Superfícies',
                description: 'Lixamento, limpeza e reparo de imperfeições antes da pintura.',
            },
            {
                title: 'Impermeabilização',
                description: 'Aplicação de produtos impermeabilizantes em áreas externas.',
            },
            {
                title: 'Consultoria de Cores e Design',
                description: 'Orientação na escolha de combinações de cores e estilos.',
            },
        ],
    },
    {
        id: 'soldadura-tetos',
        slug: 'soldadura-e-montagem-de-tetos',
        title: 'Soldadura e Montagem de Estruturas de Teto',
        category: 'Construção Civil',
        image: img8,
        summary:
            'Soldadura de estruturas metálicas, montagem de tetos de gesso e reforço de estruturas existentes.',
        details: [
            {
                title: 'Soldadura de Estruturas de Metal',
                description: 'Soldagem de aço inox, alumínio e ferro.',
            },
            {
                title: 'Montagem de Tetos de Gesso',
                description: 'Instalação de tetos rebaixados, forros acústicos e estéticos.',
            },
            {
                title: 'Sistemas de Iluminação',
                description: 'Montagem de luminárias embutidas e sistemas de iluminação LED.',
            },
            {
                title: 'Reforço de Estruturas Existentes',
                description: 'Avaliação e soldagem de reforços em vigas e estruturas metálicas.',
            },
            {
                title: 'Instalação de Paredes Divisórias',
                description: 'Montagem de paredes em drywall e estruturas de suporte.',
            },
        ],
    },
    {
        id: 'jardinagem-paisagismo',
        slug: 'jardinagem-e-paisagismo',
        title: 'Jardinagem e Paisagismo',
        category: 'Serviços',
        image: img7,
        summary:
            'Planeamento, execução e manutenção de jardins, sistemas de irrigação e elementos decorativos ao ar livre.',
        details: [
            {
                title: 'Planeamento e Projeto de Jardins',
                description: 'Criação de plantas, layouts e escolha de espécies vegetais.',
            },
            {
                title: 'Execução de Obras de Paisagismo',
                description: 'Preparação de solo, plantio, canteiros e gramados.',
            },
            {
                title: 'Manutenção de Jardins',
                description: 'Podas, controlo de pragas, irrigação e adubação.',
            },
            {
                title: 'Sistemas de Irrigação',
                description: 'Irrigação por gotejamento e sistemas de aspersão.',
            },
            {
                title: 'Elementos Decorativos',
                description: 'Cercas, pérgulas e caminhos de pedras.',
            },
            {
                title: 'Jardinagem Vertical e Coberturas Verdes',
                description: 'Jardins verticais e criação de telhados verdes.',
            },
        ],
    },
];

export const SERVICE_CATEGORIES = [
    'Todos',
    ...Array.from(new Set(SERVICES.map((s) => s.category))),
];