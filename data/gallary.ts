import img1 from "@/public/img/escola.jpeg"
import img2 from "@/public/img/4.jpeg"
import img3 from "@/public/img/5.jpeg"
import img4 from "@/public/img/2.jpeg"
import img5 from "@/public/img/1.jpeg"
import img6 from "@/public/img/6.jpeg"

export interface GalleryItem {
    id: number;
    src: string;
    title: string;
    category: string;
    location: string;
}

export const GALLERY_CATEGORIES = [
    { key: 'todos', label: 'Todos' },
    { key: 'construcao', label: 'Construção Civil' },
    { key: 'hidraulica', label: 'Engenharia Hídrica' },
    { key: 'reformas', label: 'Reformas' },
    { key: 'infraestrutura', label: 'Infraestrutura' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
    {
        id: 1,
        src: img1.src,
        title: "",
        category: "",
        location: "Social, Luena",
    },
    {
        id: 2,
        src: img2.src,
        title: "",
        category: "",
        location: "Social J., Luena",
    },
    {
        id: 3,
        src: img3.src,
        title: "",
        category: "",
        location: "Luanda Sul",
    },
    {
        id: 4,
        src: img4.src,
        title: "Pintura 3D",
        category: "",
        location: "",
    },
    {
        id: 5,
        src: img5.src,
        title: "",
        category: "",
        location: "",
    },
    {
        id: 6,
        src: img6.src,
        title: "",
        category: "",
        location: "Centralidade, Luena",
    },


];