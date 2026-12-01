import type { Doctor, Faq, GalleryItem, Plan, ProcessStep, Review, Shade, Stat, Treatment } from "@/types";

import cirugia from "@/assets/images/clinic/cirugia.jpg";
import clinica1 from "@/assets/images/clinic/clinica-1.jpg";
import clinica2 from "@/assets/images/clinic/clinica-2.jpg";
import escaner from "@/assets/images/clinic/escaner.jpg";
import rayosx from "@/assets/images/clinic/rayosx.jpg";
import revision from "@/assets/images/clinic/revision.jpg";
import sillon from "@/assets/images/clinic/sillon.jpg";
import alineador from "@/assets/images/patients/alineador.jpg";
import camila from "@/assets/images/patients/p-camila.jpg";
import jorge from "@/assets/images/patients/p-jorge.jpg";
import martin from "@/assets/images/patients/p-martin.jpg";
import sofia from "@/assets/images/patients/p-sofia.jpg";
import sonrisa from "@/assets/images/patients/sonrisa.jpg";
import andres from "@/assets/images/team/dr-andres.jpg";
import rafael from "@/assets/images/team/dr-rafael.jpg";
import lucia from "@/assets/images/team/dra-lucia.jpg";
import valeria from "@/assets/images/team/dra-valeria.jpg";

export const images = { revision, sonrisa, clinica1, clinica2, sillon, escaner, rayosx, cirugia };


export const stats: Stat[] = [
  { value: 5200, label: "pacientes atendidos" },
  { value: 15, label: "años en Miraflores" },
  { value: 98, suffix: "%", label: "vuelven a su control" },
  { value: 45, suffix: " min", label: "dura una limpieza" },
];

export const treatments: Treatment[] = [
  {
    slug: "limpieza-y-prevencion", title: "Limpieza y prevención", price: "desde S/ 120", image: revision, alt: "Odontóloga revisando los dientes de una paciente",
    description: "Ultrasonido, pulido y revisión completa. Te decimos qué está bien y qué hay que vigilar.",
    long: "Una limpieza profesional elimina el sarro que el cepillo no alcanza y previene caries y enfermedad de encías. Aprovechamos la visita para revisar cada diente y explicarte, con fotos, cómo está tu boca.",
    duration: "45 minutos", sessions: "1 sesión, cada 6 meses",
    includes: ["Ultrasonido y pulido", "Revisión de caries y encías", "Fotos intraorales", "Consejos de cepillado para tu caso"],
    faqs: [
      { question: "¿Cada cuánto debo hacerme una limpieza?", answer: "Para la mayoría de personas, cada 6 meses. Si tienes encías sensibles o usas brackets, cada 3 o 4 meses." },
      { question: "¿Duele?", answer: "No debería. Si tus encías están sensibles usamos un gel anestésico tópico antes de empezar." },
    ],
  },
  {
    slug: "ortodoncia-invisible", title: "Ortodoncia invisible", price: "desde S/ 6 900", image: escaner, alt: "Escaneo 3D para ortodoncia en una tablet",
    description: "Alineadores transparentes con escaneo 3D. Ves cómo quedará tu sonrisa antes de empezar.",
    long: "Con un escáner intraoral creamos un modelo 3D de tu boca y planificamos cada movimiento. Recibes una serie de alineadores transparentes que cambias cada dos semanas, sin brackets ni alambres.",
    duration: "6 a 18 meses", sessions: "Control cada 6 a 8 semanas",
    includes: ["Escaneo 3D y simulación del resultado", "Todos los alineadores del tratamiento", "Controles incluidos", "Retenedores al terminar"],
    faqs: [
      { question: "¿Se notan?", answer: "Casi nada. Son transparentes y se adaptan a tus dientes; la mayoría de personas no se da cuenta." },
      { question: "¿Cuántas horas al día los uso?", answer: "Entre 20 y 22 horas. Solo te los quitas para comer y cepillarte." },
    ],
  },
  {
    slug: "implantes", title: "Implantes", price: "desde S/ 3 800", image: rayosx, alt: "Doctor revisando una radiografía dental",
    description: "Planificación guiada por tomografía y cirugía en una sola sesión. Titanio suizo.",
    long: "Un implante reemplaza la raíz de un diente perdido. Lo planificamos con tomografía para colocarlo en la posición exacta, con una cirugía corta y sin cortes grandes.",
    duration: "1 hora por implante", sessions: "2 a 3 citas en 3 a 4 meses",
    includes: ["Tomografía y planificación digital", "Implante de titanio suizo", "Corona de porcelana", "Controles por un año"],
    faqs: [
      { question: "¿Duele la cirugía?", answer: "Se hace con anestesia local y, si lo prefieres, con sedación consciente. Después puede haber molestia leve por 2 o 3 días." },
      { question: "¿Cuánto dura un implante?", answer: "Con buena higiene y controles, puede durar toda la vida." },
    ],
  },
  {
    slug: "blanqueamiento", title: "Blanqueamiento", price: "desde S/ 650", image: sonrisa, alt: "Hombre sonriendo con dientes blancos",
    description: "Hasta 8 tonos más claro en una hora, sin sensibilidad de rebote.",
    long: "Blanqueamiento en consultorio con gel profesional activado por luz LED. En una sola visita aclaramos varios tonos y te llevas un kit para mantener el resultado en casa.",
    duration: "60 minutos", sessions: "1 sesión",
    includes: ["Revisión previa", "Protección de encías", "Gel profesional + luz LED", "Kit de mantenimiento para casa"],
    faqs: [
      { question: "¿Cuánto dura el resultado?", answer: "Entre 1 y 3 años, según tus hábitos. Café, té y cigarro lo acortan." },
      { question: "¿Daña el esmalte?", answer: "No. Usamos geles profesionales y protegemos encías; la sensibilidad, si aparece, es leve y pasa en 24 horas." },
    ],
  },
  {
    slug: "endodoncia", title: "Endodoncia", price: "desde S/ 450", image: cirugia, alt: "Odontólogos durante un procedimiento",
    description: "Tratamiento de conducto para salvar un diente dañado, sin dolor y con magnificación.",
    long: "Cuando una caries llega al nervio, la endodoncia limpia y sella el interior del diente para conservarlo. Trabajamos con anestesia efectiva y magnificación para hacerlo preciso y rápido.",
    duration: "60 a 90 minutos", sessions: "1 o 2 sesiones",
    includes: ["Radiografías durante el tratamiento", "Anestesia local", "Limpieza y sellado del conducto", "Control a la semana"],
    faqs: [
      { question: "¿Es doloroso?", answer: "No. Con la anestesia actual se siente como una restauración normal." },
      { question: "¿Necesito una corona después?", answer: "En molares, casi siempre. Te lo explicamos en el presupuesto." },
    ],
  },
  {
    slug: "odontopediatria", title: "Odontopediatría", price: "desde S/ 90", image: sillon, alt: "Sillón dental en consultorio",
    description: "Atención para niños desde el primer diente, con paciencia y sin miedo.",
    long: "La primera visita es casi un juego: el niño conoce el sillón, los instrumentos y a la doctora. Así crece sin miedo al dentista y detectamos a tiempo cualquier problema.",
    duration: "30 a 45 minutos", sessions: "Control cada 6 meses",
    includes: ["Revisión y limpieza", "Aplicación de flúor", "Sellantes si los necesita", "Guía para padres"],
    faqs: [
      { question: "¿Desde qué edad?", answer: "Desde que aparece el primer diente o, a más tardar, al primer año." },
      { question: "¿Puedo entrar con mi hijo?", answer: "Sí, siempre. Para muchos niños es más tranquilo." },
    ],
  },
];

export const processSteps: ProcessStep[] = [
  { title: "Llegas y te sientas", text: "Café o agua, sin esperas largas. Llenas una ficha corta en tablet.", image: clinica1, alt: "Sala de espera de la clínica" },
  { title: "Diagnóstico digital", text: "Radiografía de baja dosis y fotos intraorales. Lo ves todo en pantalla con nosotros.", image: rayosx, alt: "Radiografía digital" },
  { title: "Limpieza incluida", text: "Si no hay urgencias, sales con tus dientes limpios en la misma cita.", image: sillon, alt: "Sillón dental naranja" },
  { title: "Plan por escrito", text: "Presupuesto cerrado, con fases y fechas. Te lo llevas y decides con calma.", image: clinica2, alt: "Consultorio luminoso" },
];

export const shades: Shade[] = [
  { code: "A4", color: "#d9c08f" }, { code: "A3.5", color: "#e0ca9c" }, { code: "A3", color: "#e8d6ad" },
  { code: "A2", color: "#efe1bf" }, { code: "A1", color: "#f3e9d0" }, { code: "B1", color: "#f7f0e0" },
  { code: "0M1", color: "#fbf8f0" },
];

export const doctors: Doctor[] = [
  { name: "Dra. Valeria Ríos", role: "Directora · Rehabilitación oral", license: "COP 18 442", photo: valeria },
  { name: "Dr. Andrés Salinas", role: "Ortodoncia invisible", license: "COP 22 107", photo: andres },
  { name: "Dra. Lucía Paredes", role: "Odontopediatría", license: "COP 25 390", photo: lucia },
  { name: "Dr. Rafael Ugarte", role: "Implantes y cirugía", license: "COP 19 876", photo: rafael },
];

export const galleryFilters = [
  { id: "all", label: "Todo" },
  { id: "clinica", label: "Clínica" },
  { id: "tecnologia", label: "Tecnología" },
  { id: "pacientes", label: "Pacientes" },
] as const;

export const gallery: GalleryItem[] = [
  { category: "clinica", caption: "Consultorio 1", image: clinica2, size: "big" },
  { category: "tecnologia", caption: "Escáner intraoral", image: escaner },
  { category: "pacientes", caption: "Alineadores", image: alineador },
  { category: "clinica", caption: "Consultorio 3", image: sillon },
  { category: "tecnologia", caption: "Sala de cirugía", image: cirugia, size: "tall" },
  { category: "pacientes", caption: "Martín, 6 meses después", image: sonrisa },
  { category: "clinica", caption: "Recepción", image: clinica1 },
  { category: "tecnologia", caption: "Radiografía digital", image: rayosx },
];

export const reviews: Review[] = [
  { quote: "Tenía pánico desde niña. Me explicaron cada paso antes de hacerlo y no sentí nada. Volví la semana siguiente con mi mamá.", author: "Camila R.", treatment: "Limpieza y resinas", photo: camila },
  { quote: "Me dieron el presupuesto del implante por escrito y fue exactamente eso. Cero cobros extra.", author: "Jorge M.", treatment: "Implante unitario", photo: jorge, variant: "accent" },
  { quote: "Los alineadores son cómodos y nadie se da cuenta. Llevo 8 meses y ya casi termino.", author: "Sofía L.", treatment: "Ortodoncia invisible", photo: sofia },
  { quote: "Fui por un blanqueamiento antes de mi boda. Las fotos hablan solas.", author: "Martín V.", treatment: "Blanqueamiento", photo: martin, variant: "dark" },
  { quote: "Llevé a mi hijo de 6 años y salió pidiendo volver. Eso ya lo dice todo de la Dra. Lucía.", author: "Camila R.", treatment: "Odontopediatría", photo: camila },
];

export const plans: Plan[] = [
  { name: "Primera visita", price: "90", features: ["Evaluación completa", "Radiografía digital", "Plan por escrito"], cta: "Reservar" },
  { name: "Plan Anual", price: "39", period: "/mes", features: ["2 limpiezas al año", "Radiografías incluidas", "15% en tratamientos", "Urgencias sin costo de consulta"], featured: true, cta: "Quiero el plan" },
  { name: "Blanqueamiento", price: "650", features: ["Sesión de 60 min", "Kit para casa", "Control a los 15 días"], cta: "Reservar" },
];

export const bookingOptions = {
  treatments: ["Limpieza", "Dolor / urgencia", "Ortodoncia", "Implantes", "Blanqueamiento", "No estoy seguro"],
  hours: ["9:00", "10:30", "12:00", "15:00", "16:30", "18:00"],
};

export const faqs: Faq[] = [
  { question: "¿Duele la limpieza?", answer: "En la mayoría de casos no. Si tienes encías sensibles usamos un gel anestésico tópico antes de empezar, sin agujas." },
  { question: "¿Aceptan seguros?", answer: "Trabajamos con Pacífico, Rímac y La Positiva. Para otros seguros te damos la boleta detallada para el reembolso." },
  { question: "¿Puedo pagar en cuotas?", answer: "Sí, hasta 12 cuotas sin intereses con tarjeta en tratamientos desde S/ 1 500." },
  { question: "¿Atienden niños?", answer: "Desde el primer diente. La Dra. Lucía atiende martes, jueves y sábados." },
  { question: "¿Qué pasa si tengo una urgencia?", answer: "Escríbenos al WhatsApp. Reservamos dos espacios diarios solo para urgencias." },
];
