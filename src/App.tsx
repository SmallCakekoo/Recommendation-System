import { useState, useMemo } from "react";
import type {
  UserInputs,
  Level,
  LoadLevel,
  MoodOption,
  InterventionStyle,
} from "./types";
import { runEngine } from "./logic/engine";
import { MACROSTATE_BASES, STYLE_MODIFIERS, EXPLANATIONS } from "./data/config";

const INITIAL_INPUTS: UserInputs = {
  energia: "Medio",
  sueno: "Medio",
  estres: "Medio",
  carga: "Manejable",
  mood: "Medio-1",
  manualStyle: null,
};

const PRESETS: Record<string, Partial<UserInputs>> = {
  "Agotado (F1)": {
    energia: "Bajo" as Level,
    sueno: "Bajo" as Level,
    estres: "Bajo" as Level,
    carga: "Manejable" as LoadLevel,
    mood: "Bajo-2" as MoodOption,
  },
  "Muy Estresado (E4)": {
    energia: "Alto" as Level,
    sueno: "Medio" as Level,
    estres: "Alto" as Level,
    carga: "Manejable" as LoadLevel,
    mood: "Bajo-1" as MoodOption,
  },
  "Sobrecargado (C2)": {
    energia: "Medio" as Level,
    sueno: "Medio" as Level,
    estres: "Alto" as Level,
    carga: "Alta" as LoadLevel,
    mood: "Medio-1" as MoodOption,
  },
  "Productivo (F4)": {
    energia: "Alto" as Level,
    sueno: "Alto" as Level,
    estres: "Bajo" as Level,
    carga: "Manejable" as LoadLevel,
    mood: "Alto-1" as MoodOption,
  },
  Equilibrado: {
    energia: "Medio" as Level,
    sueno: "Medio" as Level,
    estres: "Bajo" as Level,
    carga: "Manejable" as LoadLevel,
    mood: "Medio-2" as MoodOption,
  },
};

export default function App() {
  const [inputs, setInputs] = useState<UserInputs>(INITIAL_INPUTS);
  const [showResult, setShowResult] = useState(false);
  const [overrideStyle, setOverrideStyle] = useState(false);

  // Auto-calculate result whenever inputs change
  const result = useMemo(() => runEngine(inputs), [inputs]);

  const handleInputChange = (key: keyof UserInputs, value: any) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const applyPreset = (presetName: string) => {
    setInputs({ ...INITIAL_INPUTS, ...PRESETS[presetName] });
    setShowResult(true);
  };

  const reset = () => {
    setInputs(INITIAL_INPUTS);
    setShowResult(false);
    setOverrideStyle(false);
  };

  return (
    <div className="container">
      <header style={{ marginBottom: "3rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
          Recomendación Diaria
        </h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Sistema de soporte para gestión de bienestar y carga
        </p>
      </header>

      <div className="grid">
        {/* FORM SECTION */}
        <section className="glass-panel">
          <h2
            style={{
              marginBottom: "1.5rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            Estado Actual
          </h2>

          <div className="form-group">
            <label>Nivel de Energía</label>
            <select
              value={inputs.energia}
              onChange={(e) => handleInputChange("energia", e.target.value)}
            >
              <option value="Bajo">Bajo</option>
              <option value="Medio">Medio</option>
              <option value="Alto">Alto</option>
            </select>
          </div>

          <div className="form-group">
            <label>Calidad/Horas de Sueño</label>
            <select
              value={inputs.sueno}
              onChange={(e) => handleInputChange("sueno", e.target.value)}
            >
              <option value="Bajo">Bajo ( &lt; 6h / Pobre )</option>
              <option value="Medio">Medio ( 6-7h / Regular )</option>
              <option value="Alto">Alto ( &gt;= 8h / Reparador )</option>
            </select>
          </div>

          <div className="form-group">
            <label>Nivel de Estrés Percibido</label>
            <select
              value={inputs.estres}
              onChange={(e) => handleInputChange("estres", e.target.value)}
            >
              <option value="Bajo">Bajo (Tranquilo)</option>
              <option value="Medio">Medio (Gestionable)</option>
              <option value="Alto">Alto (Abrumador)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Carga Diaria Prevista</label>
            <select
              value={inputs.carga}
              onChange={(e) => handleInputChange("carga", e.target.value)}
            >
              <option value="Manejable">Manejable (C1)</option>
              <option value="Alta">Alta / Retadora (C2)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Mood (Estado Emocional)</label>
            <select
              value={inputs.mood}
              onChange={(e) => handleInputChange("mood", e.target.value)}
            >
              <option value="Alto-1">Alto-1 (Radiante / Entusiasmado)</option>
              <option value="Alto-2">Alto-2 (Calmado / Satisfecho)</option>
              <option value="Medio-1">Medio-1 (Neutral / Funcional)</option>
              <option value="Medio-2">
                Medio-2 (Cansancio leve / Melancolía)
              </option>
              <option value="Bajo-1">Bajo-1 (Frustrado / Ansioso)</option>
              <option value="Bajo-2">Bajo-2 (Agotado / Desanimado)</option>
            </select>
          </div>

          <div
            className="toggle-container"
            style={{
              borderTop: "1px solid var(--glass-border)",
              paddingTop: "1rem",
            }}
          >
            <label className="switch">
              <input
                type="checkbox"
                checked={overrideStyle}
                onChange={(e) => {
                  setOverrideStyle(e.target.checked);
                  if (!e.target.checked) handleInputChange("manualStyle", null);
                }}
              />
              <span className="slider"></span>
            </label>
            <span style={{ fontSize: "0.875rem" }}>
              Elegir estilo de intervención manualmente
            </span>
          </div>

          {overrideStyle && (
            <div className="form-group" style={{ marginTop: "1rem" }}>
              <label>Estilo Manual</label>
              <select
                value={inputs.manualStyle || result.style}
                onChange={(e) =>
                  handleInputChange(
                    "manualStyle",
                    e.target.value as InterventionStyle,
                  )
                }
              >
                <option value="Contenedora">Contenedora</option>
                <option value="Directiva">Directiva</option>
                <option value="Estratégica">Estratégica</option>
              </select>
            </div>
          )}

          <div
            style={{
              marginTop: "2rem",
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
            }}
          >
            <button
              className="btn btn-primary"
              style={{ flex: 1, color: "white" }}
              onClick={() => setShowResult(true)}
            >
              Generar Recomendación
            </button>
            <button className="btn btn-secondary" onClick={reset}>
              Reset
            </button>
          </div>

          <div style={{ marginTop: "2rem" }}>
            <p
              style={{
                fontSize: "0.75rem",
                color: "var(--text-secondary)",
                marginBottom: "0.5rem",
              }}
            >
              PRESETS RÁPIDOS:
            </p>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {Object.keys(PRESETS).map((name) => (
                <div
                  key={name}
                  className="preset-chip"
                  onClick={() => applyPreset(name)}
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: DEBUG + RESULT */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          {/* DEBUG PANEL */}
          <section className="glass-panel debug-card">
            <h3
              style={{
                marginBottom: "1rem",
                color: "var(--text-primary)",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>Depuración</span>
              <span
                className="badge"
                style={{
                  background: "rgba(0,0,0,0.05)",
                  color: "var(--text-secondary)",
                }}
              >
                v1.0 Rule-Based
              </span>
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "1rem",
                marginBottom: "1.5rem",
              }}
            >
              <div>
                <span className="badge badge-f">{result.f}</span>
                <p style={{ marginTop: "0.25rem" }}>
                  {EXPLANATIONS.F[result.f]}
                </p>
              </div>
              <div>
                <span className="badge badge-e">{result.e}</span>
                <p style={{ marginTop: "0.25rem" }}>
                  {EXPLANATIONS.E[result.e]}
                </p>
              </div>
              <div>
                <span className="badge badge-c">{result.c}</span>
                <p style={{ marginTop: "0.25rem" }}>
                  {EXPLANATIONS.C[result.c]}
                </p>
              </div>
              <div>
                <span
                  className="badge"
                  style={{ background: "rgba(255,255,255,0.1)" }}
                >
                  {result.style}
                </span>
                <p style={{ marginTop: "0.25rem" }}>Modo: {result.style}</p>
              </div>
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.7rem",
                  textTransform: "uppercase",
                  marginBottom: "0.5rem",
                }}
              >
                Log de Decisiones:
              </p>
              {result.logs.map((log, i) => (
                <div key={i} className="log-item">
                  {log}
                </div>
              ))}
            </div>

            <div
              style={{
                borderTop: "1px solid var(--glass-border)",
                paddingTop: "1rem",
              }}
            >
              <p>
                <strong>Fórmula:</strong> ( {result.f} + {result.e} + {result.c}{" "}
                ) →{" "}
                <span style={{ color: "var(--primary)", fontWeight: "bold" }}>
                  {result.macrostate}
                </span>
              </p>
            </div>
          </section>

          {/* RESULT PANEL */}
          {showResult ? (
            <section
              className="glass-panel"
              style={{ borderLeft: "6px solid var(--primary)" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "1.5rem",
                }}
              >
                <div>
                  <span
                    className="badge badge-f"
                    style={{ marginBottom: "0.5rem", display: "inline-block" }}
                  >
                    MACROESTADO
                  </span>
                  <h2 style={{ fontSize: "1.75rem", color: "var(--primary)" }}>
                    {result.macrostate}
                  </h2>
                </div>
              </div>

              <div className="recommendation-content">
                <p style={{ marginBottom: "1.5rem", fontWeight: 500 }}>
                  {MACROSTATE_BASES[result.macrostate]}
                </p>
                <div
                  style={{
                    padding: "1rem",
                    background: "rgba(255,255,255,0.03)",
                    borderRadius: "12px",
                    border: "1px dashed var(--glass-border)",
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "var(--text-secondary)",
                      marginBottom: "0.5rem",
                      textTransform: "uppercase",
                    }}
                  >
                    Ajuste por Estilo {result.style}:
                  </p>
                  <p>{STYLE_MODIFIERS[result.style]}</p>
                </div>
              </div>

              <div style={{ marginTop: "2rem" }}>
                <details style={{ cursor: "pointer" }}>
                  <summary
                    style={{
                      fontSize: "0.875rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    Ver componentes de la recomendación
                  </summary>
                  <div
                    style={{
                      marginTop: "1rem",
                      fontSize: "0.9rem",
                      color: "var(--text-secondary)",
                      paddingLeft: "1rem",
                      borderLeft: "2px solid var(--glass-border)",
                    }}
                  >
                    <p>
                      <strong>Base:</strong>{" "}
                      {MACROSTATE_BASES[result.macrostate]}
                    </p>
                    <p style={{ marginTop: "0.5rem" }}>
                      <strong>Modificador ({result.style}):</strong>{" "}
                      {STYLE_MODIFIERS[result.style]}
                    </p>
                  </div>
                </details>
              </div>
            </section>
          ) : (
            <div
              className="glass-panel"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "200px",
                textAlign: "center",
                color: "var(--text-secondary)",
              }}
            >
              <div>
                <p>
                  Completa el formulario y haz clic en "Generar Recomendación"
                  para ver tu plan personalizado.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
