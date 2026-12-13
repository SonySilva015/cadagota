import { StaticImageData } from "next/image";

export interface Project {
    id: number;
    title: string;
    category: string;
    location: string;
    img: StaticImageData;
    desc: string;
}

export interface Testimonial {
    name: string;
    role: string;
    avatar: string;
    text: string;
}

export interface FormData {
    nome: string;
    telefone: string;
    email: string;
    servico: string;
    mensagem: string;
}