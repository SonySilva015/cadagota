import type { Project } from '../types';
import img1 from '@/public/img/1.jpeg'
import img2 from '@/public/img/2.jpeg'
import img3 from '@/public/img/3.jpeg'
import img4 from '@/public/img/8.jpeg'
import img5 from '@/public/img/escola.jpeg'

export const IMAGES = {
    projects: [
        {
            id: 1,
            title: "",
            category: "construcao",
            location: "Bairro social, luena",
            img: img1,
            desc: "Implementação de sistema de tratamento de águas e rede de bombeamento industrial."
        },
        {
            id: 2,
            title: "Pintura 3D",
            category: "construcao",
            location: "Siani Novo, luena",
            img: img2,
            desc: "Construção de estrutura em betão armado com 12 pisos e parque subterrâneo."
        },
        {
            id: 3,
            title: "Teto decorado com pladurs",
            category: "construcao",
            location: "Luanda Sul",
            img: img3,
            desc: "Remodelação integral de fachadas ventiladas, escritórios modernos e climatização."
        },
        {
            id: 4,
            title: "Cozinha estilo Americano",
            category: "construcao",
            location: "Luena",
            img: img4,
            desc: "Canalização e instalação de coletores de grande porte para contenção de águas pluviais."
        },
        {
            id: 5,
            title: "Pintura do edifício Escola Nelson Mandela",
            category: "construcao",
            location: "Bairro Social, Luena",
            img: img5,
            desc: "Edificação de armazéns industriais e pavimento reforçado para frota pesada."
        },
        {
            id: 6,
            title: "Manutenção Predial Continuada",
            category: "servicos",
            location: "Marginal de Luanda",
            img: img2,
            desc: "Gestão técnica preventiva e corretiva de sistemas elétricos e sanitários em torre de escritórios."
        },
        {
            id: 6,
            title: "Manutenção Predial Continuada",
            category: "servicos",
            location: "Marginal de Luanda",
            img: img3,
            desc: "Gestão técnica preventiva e corretiva de sistemas elétricos e sanitários em torre de escritórios."
        }
    ] as Project[],

};