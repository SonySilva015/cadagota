
import { StaticImageData } from 'next/image';
import { IMAGES } from './images';
import img from '@/public/img/cana1.png'

export interface Service {
    img: StaticImageData;
    alt: string;
    title: string;
    desc: string;
    features: string[];
    accent: 'blue' | 'green';
}

export const SERVICES: Service[] = [
    {

        img: img,
        alt: 'Construção Civil',
        title: 'Construção Civil & Edificações',
        desc: 'Construção de edifícios residenciais, comerciais e infraestruturas públicas com controlo de qualidade de materiais.',
        features: ['Estruturas em Betão Armado', 'Alvenaria & Coberturas'],
        accent: 'blue',
    },
    {

        img: img,
        alt: 'Canalização e Hidráulica',
        title: 'Infraestruturas Hidráulicas',
        desc: 'Sistemas de abastecimento de água potável, saneamento básico, redes de esgoto e fossas sépticas de alta eficiência.',
        features: ['Redes de Água e Drenagem', 'Reservatórios & Estações de Bombagem'],
        accent: 'green',
    },
    {

        img: img,
        alt: 'Reformas e Remodelações',
        title: 'Reformas & Remodelações',
        desc: 'Reabilitação integral de edifícios, pintura técnica, impermeabilização de lajes e colocação de pavimentos modernos.',
        features: ['Pinturas de Fachadas & Interiores', 'Pladur, Tetos Falsos & Revestimentos'],
        accent: 'blue',
    },
    {

        img: img,
        alt: 'Instalações Elétricas e Sanitárias',
        title: 'Instalações Elétricas & Sanitárias',
        desc: 'Montagem de quadros elétricos, redes de baixa tensão, geradores e instalações sanitárias prediais certificadas.',
        features: ['Redes Elétricas em Baixa Tensão', 'Aparelhagem Sanitária & Termoacumuladores'],
        accent: 'green',
    },
    {

        img: img,
        alt: 'Prestação de Serviços & Consultoria',
        title: 'Prestação de Serviços & Consultoria',
        desc: 'Consultoria técnica de engenharia, mediação de projetos, fornecimento de mão de obra qualificada e logística de estaleiro.',
        features: ['Gestão de Estaleiros de Obra', 'Avaliação Técnica & Orçamentação'],
        accent: 'blue',
    },
    {

        img: img,
        alt: 'Manutenção Continuada',
        title: 'Manutenção de Infraestruturas',
        desc: 'Serviços preventivos e corretivos continuados para condomínios, instalações de multinacionais e centros comerciais.',
        features: ['Contratos de Assistência 24/7', 'Higienização e Deteção de Fugas'],
        accent: 'green',
    },
];