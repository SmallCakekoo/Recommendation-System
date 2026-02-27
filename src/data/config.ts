import type { Macrostate, InterventionStyle } from "../types";

export const MACROSTATE_BASES: Record<Macrostate, string> = {
  "Recuperación Necesaria":
    "Tu cuerpo está pidiendo una pausa clara. Los indicadores de energía y sueño sugieren que antes de buscar productividad, necesitamos restaurar tus recursos básicos.",
  "Regulación Emocional":
    "Hoy el foco está en procesar y calmar. Hay una carga emocional o de estrés que requiere atención inmediata para que no se convierta en agotamiento.",
  "Sobrecarga Académica":
    "Te encuentras frente a una montaña de tareas con recursos limitados. El objetivo de hoy es priorizar y gestionar la carga de manera quirúrgica.",
  "Activación / Optimización":
    "Tienes el viento a favor. Es un excelente momento para abordar desafíos complejos o avanzar en proyectos que requieren alta concentración.",
  "Estado Estable":
    "Te encuentras en un punto de equilibrio funcional. Es un buen día para mantener el ritmo y cuidar que los hábitos sigan sosteniendo este bienestar.",
};

export const STYLE_MODIFIERS: Record<InterventionStyle, string> = {
  Contenedora:
    "Prioriza el autocuidado amable. Visualiza el día como un espacio seguro; no te exijas perfección, solo presencia. Escucha a tu cuerpo y detente si es necesario.",
  Directiva:
    "Sigue un plan estructurado. Divide tus tareas en pasos muy pequeños y concretos. Hoy el éxito vendrá de la disciplina externa y el orden táctico.",
  Estratégica:
    "Mira el panorama general. Elige tus batallas con sabiduría y busca la máxima eficiencia. Aprovecha tu lucidez para tomar decisiones importantes.",
};

export const EXPLANATIONS = {
  F: {
    F1: "Recursos fisiológicos bajos (Agotamiento)",
    F2: "Recursos fisiológicos limitados",
    F3: "Recursos fisiológicos adecuados",
    F4: "Recursos fisiológicos óptimos",
  },
  E: {
    E1: "Estrés bajo / Regulación óptima",
    E2: "Estrés moderado / Manejable",
    E3: "Estrés elevado / Alerta",
    E4: "Estrés alto / Desregulación",
  },
  C: {
    C1: "Carga diaria manejable",
    C2: "Carga diaria alta / Retadora",
  },
};
