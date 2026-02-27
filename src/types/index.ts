export type Level = "Bajo" | "Medio" | "Alto";
export type LoadLevel = "Manejable" | "Alta";

export interface UserInputs {
  energia: Level;
  sueno: Level;
  estres: Level;
  carga: LoadLevel;
  mood: MoodOption;
  manualStyle: InterventionStyle | null;
}

export type MoodOption =
  | "Alto-1"
  | "Alto-2"
  | "Medio-1"
  | "Medio-2"
  | "Bajo-1"
  | "Bajo-2";

export type FCategory = "F1" | "F2" | "F3" | "F4";
export type ECategory = "E1" | "E2" | "E3" | "E4";
export type CCategory = "C1" | "C2";
export type InterventionStyle = "Contenedora" | "Directiva" | "Estratégica";

export type Macrostate =
  | "Recuperación Necesaria"
  | "Regulación Emocional"
  | "Sobrecarga Académica"
  | "Activación / Optimización"
  | "Estado Estable";

export interface RecommendationResult {
  f: FCategory;
  e: ECategory;
  c: CCategory;
  moodLevel: Level;
  style: InterventionStyle;
  macrostate: Macrostate;
  logs: string[];
}
