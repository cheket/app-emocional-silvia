import React, { useMemo, useState } from "react";
import "./App.css";

export default function App() {
  const EMOTIONS = [
    "Ansiedad",
    "Tristeza",
    "Enfado",
    "Calma",
    "Alegría",
    "Cansancio",
    "Frustración",
    "Soledad",
    "Miedo",
    "Otra",
  ];

  const BODY_AREAS = [
    "Pecho",
    "Estómago",
    "Garganta",
    "Cabeza",
    "Mandíbula",
    "Hombros",
    "Espalda",
    "Manos",
    "Piernas",
    "Cuerpo entero",
    "Otra",
  ];

  const loadEntries = () => {
    try {
      const raw = localStorage.getItem("silvia-emociones-entries");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const loadReflection = () => {
    try {
      return localStorage.getItem("silvia-emociones-reflection") || "";
    } catch {
      return "";
    }
  };

  const [entries, setEntries] = useState(loadEntries);
  const [reflection, setReflection] = useState(loadReflection);
  const [form, setForm] = useState({
    emotion: "",
    body: "",
    intensity: 5,
    trigger: "",
    need: "",
    technique: "",
    notes: "",
  });

  const today = new Date().toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const todayKey = new Date().toISOString().slice(0, 10);

  const todayEntries = useMemo(
    () => entries.filter((e) => e.dateKey === todayKey),
    [entries, todayKey]
  );

  const lastEntries = useMemo(() => [...entries].reverse().slice(0, 8), [entries]);

  const saveEntries = (next) => {
    setEntries(next);
    localStorage.setItem("silvia-emociones-entries", JSON.stringify(next));
  };

  const saveReflection = (value) => {
    setReflection(value);
    localStorage.setItem("silvia-emociones-reflection", value);
  };

  const handleAdd = () => {
    if (!form.emotion || !form.body) return;

    const newEntry = {
      id: crypto.randomUUID(),
      createdAt: new Date().toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      iso: new Date().toISOString(),
      dateKey: todayKey,
      ...form,
    };

    saveEntries([...entries, newEntry]);
    setForm({
      emotion: "",
      body: "",
      intensity: 5,
      trigger: "",
      need: "",
      technique: "",
      notes: "",
    });
  };

  const removeEntry = (id) => {
    saveEntries(entries.filter((e) => e.id !== id));
  };

  const countToday = todayEntries.length;
  const progress = Math.min((countToday / 3) * 100, 100);

  const mostCommonEmotion = useMemo(() => {
    if (!todayEntries.length) return "—";
    const map = {};
    for (const e of todayEntries) {
      map[e.emotion] = (map[e.emotion] || 0) + 1;
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1])[0][0];
  }, [todayEntries]);

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", padding: "24px", color: "#0f172a", fontFamily: "Arial, sans-serif" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gap: "24px" }}>
        <div style={{ borderRadius: "24px", background: "#fff", padding: "24px", border: "1px solid #e2e8f0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
            <div>
              <h1 style={{ fontSize: "32px", margin: 0 }}>Trabajo emocional · Silvia</h1>
              <p style={{ color: "#475569" }}>Herramienta simple para cumplir la rutina sin comerte la cabeza.</p>
              <p style={{ color: "#64748b", textTransform: "capitalize" }}>{today}</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(120px, 1fr))", gap: "12px" }}>
              <div style={{ borderRadius: "18px", background: "#f8fafc", padding: "16px", textAlign: "center", border: "1px solid #e2e8f0" }}>
                <div style={{ fontSize: "28px", fontWeight: "bold" }}>{countToday}/3</div>
                <div style={{ fontSize: "12px", color: "#64748b" }}>Chequeos hoy</div>
              </div>
              <div style={{ borderRadius: "18px", background: "#f8fafc", padding: "16px", textAlign: "center", border: "1px solid #e2e8f0" }}>
                <div style={{ fontSize: "28px", fontWeight: "bold" }}>{mostCommonEmotion}</div>
                <div style={{ fontSize: "12px", color: "#64748b" }}>Emoción dominante</div>
              </div>
              <div style={{ borderRadius: "18px", background: "#f8fafc", padding: "16px", textAlign: "center", border: "1px solid #e2e8f0" }}>
                <div style={{ fontSize: "28px", fontWeight: "bold" }}>5 min</div>
                <div style={{ fontSize: "12px", color: "#64748b" }}>Reflexión diaria</div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#475569", marginBottom: "8px" }}>
              <span>Progreso del día</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div style={{ height: "12px", background: "#e2e8f0", borderRadius: "999px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${progress}%`, background: "#0f172a", borderRadius: "999px" }} />
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          <div style={{ borderRadius: "24px", background: "#fff", padding: "24px", border: "1px solid #e2e8f0" }}>
            <h2>Añadir chequeo emocional</h2>
            <p style={{ color: "#475569" }}>Hazlo rápido. No busques perfección.</p>

            <div style={{ display: "grid", gap: "16px", marginTop: "20px" }}>
              <div>
                <label>¿Qué sientes?</label>
                <select
                  style={{ width: "100%", marginTop: "6px", padding: "12px", borderRadius: "16px" }}
                  value={form.emotion}
                  onChange={(e) => setForm({ ...form, emotion: e.target.value })}
                >
                  <option value="">Selecciona emoción</option>
                  {EMOTIONS.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label>¿Dónde la notas?</label>
                <select
                  style={{ width: "100%", marginTop: "6px", padding: "12px", borderRadius: "16px" }}
                  value={form.body}
                  onChange={(e) => setForm({ ...form, body: e.target.value })}
                >
                  <option value="">Selecciona zona corporal</option>
                  {BODY_AREAS.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label>Intensidad: {form.intensity}/10</label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={form.intensity}
                  onChange={(e) => setForm({ ...form, intensity: Number(e.target.value) })}
                  style={{ width: "100%", marginTop: "8px" }}
                />
              </div>

              <div>
                <label>¿Qué lo provoca?</label>
                <input
                  style={{ width: "100%", marginTop: "6px", padding: "12px", borderRadius: "16px" }}
                  placeholder="Trabajo, cansancio, discusión, pensamientos..."
                  value={form.trigger}
                  onChange={(e) => setForm({ ...form, trigger: e.target.value })}
                />
              </div>

              <div>
                <label>¿Qué necesitas?</label>
                <input
                  style={{ width: "100%", marginTop: "6px", padding: "12px", borderRadius: "16px" }}
                  placeholder="Parar, dormir, hablar, respirar..."
                  value={form.need}
                  onChange={(e) => setForm({ ...form, need: e.target.value })}
                />
              </div>

              <div>
                <label>¿Qué técnica has usado?</label>
                <input
                  style={{ width: "100%", marginTop: "6px", padding: "12px", borderRadius: "16px" }}
                  placeholder="Respirar, caminar, distraerme, ninguna..."
                  value={form.technique}
                  onChange={(e) => setForm({ ...form, technique: e.target.value })}
                />
              </div>

              <div>
                <label>Notas rápidas</label>
                <textarea
                  style={{ width: "100%", marginTop: "6px", padding: "12px", borderRadius: "16px", minHeight: "100px" }}
                  placeholder="Opcional"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>

              <button
                onClick={handleAdd}
                style={{ background: "#0f172a", color: "#fff", border: "none", padding: "14px", borderRadius: "16px", cursor: "pointer" }}
              >
                Guardar chequeo
              </button>
            </div>
          </div>

          <div style={{ display: "grid", gap: "24px" }}>
            <div style={{ borderRadius: "24px", background: "#fff", padding: "24px", border: "1px solid #e2e8f0" }}>
              <h2>Reflexión de 5 minutos</h2>
              <p style={{ color: "#475569" }}>Al final del día, escribe cómo te has sentido. Sin novela.</p>
              <textarea
                style={{ width: "100%", marginTop: "16px", padding: "12px", borderRadius: "16px", minHeight: "180px" }}
                placeholder="Hoy me he sentido..."
                value={reflection}
                onChange={(e) => saveReflection(e.target.value)}
              />
            </div>

            <div style={{ borderRadius: "24px", background: "#fff", padding: "24px", border: "1px solid #e2e8f0" }}>
              <h2>Chequeos de hoy</h2>
              <div style={{ marginTop: "16px", display: "grid", gap: "12px" }}>
                {todayEntries.length === 0 ? (
                  <div style={{ borderRadius: "16px", background: "#f8fafc", padding: "16px", color: "#64748b", border: "1px dashed #cbd5e1" }}>
                    Aún no has metido nada hoy. Mete el primero y deja de ir en automático.
                  </div>
                ) : (
                  todayEntries.map((entry) => (
                    <div key={entry.id} style={{ borderRadius: "16px", background: "#f8fafc", padding: "16px", border: "1px solid #e2e8f0" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
                        <div>
                          <div style={{ fontWeight: "bold" }}>{entry.createdAt} · {entry.emotion}</div>
                          <div style={{ fontSize: "14px", color: "#475569", marginTop: "4px" }}>
                            Zona: {entry.body} · Intensidad: {entry.intensity}/10
                          </div>
                          {entry.trigger && <div style={{ fontSize: "14px", marginTop: "8px" }}><strong>Provoca:</strong> {entry.trigger}</div>}
                          {entry.need && <div style={{ fontSize: "14px" }}><strong>Necesitas:</strong> {entry.need}</div>}
                          {entry.technique && <div style={{ fontSize: "14px" }}><strong>Técnica:</strong> {entry.technique}</div>}
                          {entry.notes && <div style={{ fontSize: "14px" }}><strong>Notas:</strong> {entry.notes}</div>}
                        </div>
                        <button
                          onClick={() => removeEntry(entry.id)}
                          style={{ height: "fit-content", padding: "10px 12px", borderRadius: "12px", cursor: "pointer" }}
                        >
                          Borrar
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderRadius: "24px", background: "#fff", padding: "24px", border: "1px solid #e2e8f0" }}>
          <h2>Últimos registros</h2>
          <div style={{ marginTop: "16px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
            {lastEntries.length === 0 ? (
              <div style={{ color: "#64748b" }}>Todavía no hay registros guardados.</div>
            ) : (
              lastEntries.map((entry) => (
                <div key={entry.id} style={{ borderRadius: "16px", background: "#f8fafc", padding: "16px", border: "1px solid #e2e8f0" }}>
                  <div style={{ fontSize: "12px", color: "#64748b" }}>
                    {new Date(entry.iso).toLocaleDateString("es-ES")} · {entry.createdAt}
                  </div>
                  <div style={{ fontWeight: "bold", marginTop: "6px" }}>{entry.emotion}</div>
                  <div style={{ fontSize: "14px", color: "#475569" }}>
                    {entry.body} · {entry.intensity}/10
                  </div>
                  {entry.need && <div style={{ fontSize: "14px", marginTop: "8px" }}>Necesidad: {entry.need}</div>}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}