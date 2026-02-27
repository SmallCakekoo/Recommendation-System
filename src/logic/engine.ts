import type {
  UserInputs,
  FCategory,
  ECategory,
  Level,
  InterventionStyle,
  Macrostate,
  RecommendationResult,
  CCategory,
} from "../types";

const levelToScore = (l: Level): number => {
  if (l === "Bajo") return 0;
  if (l === "Medio") return 1;
  return 2;
};

export const computeF = (energia: Level, sueno: Level): FCategory => {
  const score = levelToScore(energia) + levelToScore(sueno);
  if (score <= 1) return "F1";
  if (score === 2) return "F2";
  if (score === 3) return "F3";
  return "F4";
};

export const computeE = (estres: Level, moodLevel: Level): ECategory => {
  if (estres === "Alto" && moodLevel === "Bajo") return "E4";
  if (estres === "Alto" || (estres === "Medio" && moodLevel === "Bajo"))
    return "E3";
  if (estres === "Bajo" && moodLevel === "Bajo") return "E2";
  if (estres === "Medio" && moodLevel !== "Bajo") return "E2";
  return "E1";
};

export const computeC = (carga: string): CCategory => {
  return carga === "Alta" ? "C2" : "C1";
};

export const getMoodLevel = (mood: string): Level => {
  if (mood.startsWith("Alto")) return "Alto";
  if (mood.startsWith("Medio")) return "Medio";
  return "Bajo";
};

export const getDefaultStyle = (moodLevel: Level): InterventionStyle => {
  if (moodLevel === "Bajo") return "Contenedora";
  if (moodLevel === "Medio") return "Directiva";
  return "Estratégica";
};

export const computeMacrostate = (
  f: FCategory,
  e: ECategory,
  c: CCategory,
  moodLevel: Level,
  estres: Level,
): { state: Macrostate; logs: string[] } => {
  const logs: string[] = [];

  // Priority 1: Recuperación Necesaria si F1
  if (f === "F1") {
    logs.push(
      "Activado: Prioridad 1 - Recuperación Necesaria por recursos fisiológicos críticos (F1)",
    );
    return { state: "Recuperación Necesaria", logs };
  }

  // Priority 2: Regulación Emocional si E4 o (mood bajo & estrés alto)
  if (e === "E4" || (moodLevel === "Bajo" && estres === "Alto")) {
    logs.push(
      "Activado: Prioridad 2 - Regulación Emocional por desregulación alta (E4 o Stress Alto + Mood Bajo)",
    );
    return { state: "Regulación Emocional", logs };
  }

  // Priority 3: Sobrecarga Académica si C2 & (E3/E4 o estrés medio/alto)
  if (c === "C2" && (e === "E3" || estres !== "Bajo")) {
    logs.push(
      "Activado: Prioridad 3 - Sobrecarga Académica por alta carga con estrés elevado (C2 + E3/E4)",
    );
    return { state: "Sobrecarga Académica", logs };
  }

  // Priority 4: Activación/Optimización si (F3/F4) & C1 & (E1/E2)
  if ((f === "F3" || f === "F4") && c === "C1" && (e === "E1" || e === "E2")) {
    logs.push(
      "Activado: Prioridad 4 - Activación / Optimización por balance positivo de recursos",
    );
    return { state: "Activación / Optimización", logs };
  }

  // Si no: Estado Estable
  logs.push(
    "Activado: Estado por defecto - Estado Estable (Sin alertas críticas)",
  );
  return { state: "Estado Estable", logs };
};

export const runEngine = (inputs: UserInputs): RecommendationResult => {
  const moodLevel = getMoodLevel(inputs.mood);
  const f = computeF(inputs.energia, inputs.sueno);
  const e = computeE(inputs.estres, moodLevel);
  const c = computeC(inputs.carga);

  const style = inputs.manualStyle || getDefaultStyle(moodLevel);
  const { state: macrostate, logs } = computeMacrostate(
    f,
    e,
    c,
    moodLevel,
    inputs.estres,
  );

  return {
    f,
    e,
    c,
    moodLevel,
    style,
    macrostate,
    logs,
  };
};
