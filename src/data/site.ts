import type { NavLink } from "@/types";

export const site = {
  name: "Alba",
  tagline: "estudio dental",
  title: "Alba · Estudio Dental en Miraflores",
  description:
    "Estudio dental en Miraflores. Limpiezas, ortodoncia invisible, implantes y blanqueamiento. Reserva tu cita en línea.",
  phone: "(01) 445 2210",
  address: "Av. Larco 742, piso 3, Miraflores",
  hours: "Lun–Vie 9:00–20:00 · Sáb 9:00–14:00",
  rating: { score: "4.9", count: 612 },
  email: "hola@albadental.pe",
  whatsapp: "+51 987 654 321",
  /** Datos legales de la empresa (ficticios, para práctica) */
  company: {
    legalName: "Alba Estudio Dental S.A.C.",
    ruc: "20612345678",
    fiscalAddress: "Av. José Larco 742, Of. 301, Miraflores, Lima",
    founded: "2011",
    director: "Dra. Valeria Ríos Paredes",
    directorLicense: "COP 18442",
    renipress: "00012345",
  },
  social: [
    { label: "Instagram", href: "#" },
    { label: "TikTok", href: "#" },
    { label: "WhatsApp", href: "https://wa.me/51987654321" },
  ],
} as const;

export const navLinks: NavLink[] = [
  { label: "Tratamientos", href: "/tratamientos" },
  {
    label: "Sobre nosotros",
    href: "/nosotros",
    children: [
      { label: "Quiénes somos", href: "/nosotros", text: "Historia y forma de trabajar" },
      { label: "Especialistas", href: "/nosotros#equipo", text: "Conoce a quién te atiende" },
      { label: "Datos de la empresa", href: "/nosotros#empresa", text: "RUC, razón social y registros" },
    ],
  },
  { label: "Contacto", href: "/contacto" },
];

/** Contorno del diente usado en logo, favicon y preloader. */
export const TOOTH_PATH =
  "M20 6c-9 0-14 7-14 16 0 9 4 14 6 22 2 9 3 16 8 16 4 0 5-8 7-15 1-3 2-4 5-4s4 1 5 4c2 7 3 15 7 15 5 0 6-7 8-16 2-8 6-13 6-22 0-9-5-16-14-16-6 0-8 3-12 3S26 6 20 6z";
