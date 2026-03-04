import { useState, useEffect, useRef } from "react";

const CASES = [
  {
    id: "talma",
    tag: "AUDITORÍA",
    title: "Detección de Discrepancias en Consumo de Alimentos",
    client: "Operador Aeroportuario Nacional",
    industry: "Aviación / Servicios",
    duration: "4 semanas",
    color: "#0F766E",
    accent: "#14B8A6",
    bg: "#F0FDFA",
    problem: "La empresa operaba servicios de alimentación para empleados en 9 estaciones aeroportuarias. Los registros de consumo se llevaban en formatos dispares (Excel, papel, sistemas locales) sin cruce con los registros de asistencia. No existía forma de verificar si los consumos correspondían a empleados que efectivamente estaban en turno.",
    solution: "Diseñé un modelo integral en Power BI que cruzó automáticamente 26,000 registros de consumo contra datos de asistencia de múltiples fuentes. Desarrollé fórmulas DAX con uniones multi-condición y creé un \"diccionario maestro de DNI\" para resolver números de identificación corruptos entre los diferentes sistemas de datos.",
    results: [
      { metric: "26,000", label: "Registros analizados", icon: "📊" },
      { metric: "9,000", label: "Discrepancias detectadas", icon: "🔍" },
      { metric: "~35%", label: "Tasa de irregularidad", icon: "⚠️" },
      { metric: "9", label: "Estaciones auditadas", icon: "🛫" },
    ],
    tools: ["Power BI", "DAX", "Power Query", "Excel"],
    keyInsight: "El cruce automatizado reveló que aproximadamente 1 de cada 3 consumos registrados no correspondía a personal en turno activo — información que era imposible de obtener con los procesos manuales anteriores.",
  },
  {
    id: "horarios",
    tag: "CONSOLIDACIÓN",
    title: "Estandarización de Turnos Multi-Aeropuerto",
    client: "Operador Aeroportuario Nacional",
    industry: "Aviación / RRHH",
    duration: "3 semanas",
    color: "#7C3AED",
    accent: "#A78BFA",
    bg: "#F5F3FF",
    problem: "La programación de turnos de 956 empleados distribuidos en 6 aeropuertos del Perú se gestionaba en archivos Excel independientes, con formatos diferentes en cada estación. No existía una vista unificada para análisis de dotación ni cumplimiento de jornadas laborales.",
    solution: "Construí un proceso automatizado de consolidación con Power Query que normalizó los diferentes formatos de cada aeropuerto en una estructura única. El sistema detecta automáticamente el formato de origen y aplica las transformaciones correspondientes, generando un dataset limpio y unificado listo para análisis.",
    results: [
      { metric: "956", label: "Empleados consolidados", icon: "👥" },
      { metric: "6", label: "Aeropuertos integrados", icon: "✈️" },
      { metric: "1", label: "Formato unificado", icon: "📋" },
      { metric: "95%", label: "Reducción de tiempo", icon: "⚡" },
    ],
    tools: ["Power Query", "Excel", "Office Scripts"],
    keyInsight: "Lo que antes tomaba días de trabajo manual copiando y reformateando archivos se redujo a un proceso de minutos con actualización automática.",
  },
  {
    id: "tesis",
    tag: "AUTOMATIZACIÓN",
    title: "Plataforma de Auditoría de Indicadores Operacionales",
    client: "Proyecto de Tesis — Universidad Continental",
    industry: "Ingeniería Industrial",
    duration: "6 meses",
    color: "#DC2626",
    accent: "#F87171",
    bg: "#FEF2F2",
    problem: "El proceso de auditoría de indicadores operacionales en empresas del sector se realizaba de forma completamente manual: recopilación de datos dispersos, cálculos en hojas de cálculo sin validación, y generación de informes que tomaban semanas. Los errores humanos eran frecuentes y la trazabilidad inexistente.",
    solution: "Desarrollé un prototipo web funcional que automatiza el ciclo completo: ingesta de datos desde múltiples fuentes, cálculo automatizado de indicadores con reglas de validación, generación de dashboards en tiempo real y exportación de informes estandarizados. La arquitectura permite escalar a diferentes tipos de operaciones.",
    results: [
      { metric: "95%", label: "Reducción en tiempo de análisis", icon: "⏱️" },
      { metric: "5 días → 20 min", label: "Tiempo de análisis", icon: "📈" },
      { metric: "100%", label: "Trazabilidad de datos", icon: "🔗" },
      { metric: "0", label: "Errores de cálculo", icon: "✅" },
    ],
    tools: ["Web App", "Dashboards", "Automatización", "Power BI"],
    keyInsight: "El prototipo demostró que la automatización no solo ahorra tiempo sino que transforma la calidad de la información para la toma de decisiones.",
  },
  {
    id: "caja",
    tag: "CONCILIACIÓN",
    title: "Auditoría de Caja vs. Registros SAP",
    client: "Operador Aeroportuario Nacional",
    industry: "Finanzas / Control Interno",
    duration: "2 semanas",
    color: "#D97706",
    accent: "#FBBF24",
    bg: "#FFFBEB",
    problem: "Los arqueos de caja en estaciones provinciales se realizaban de forma presencial con formatos manuales. No existía un cruce sistematizado entre los montos físicos contados y los saldos registrados en SAP, lo que dificultaba detectar diferencias y fondos no registrados.",
    solution: "Diseñé un proceso de conciliación automatizada que compara los resultados de arqueos físicos contra los registros contables de SAP por estación y por cuenta. El sistema genera automáticamente un reporte de diferencias con clasificación por tipo de discrepancia y nivel de materialidad.",
    results: [
      { metric: "S/7,200", label: "Fondos no registrados detectados", icon: "💰" },
      { metric: "6", label: "Estaciones con diferencias", icon: "📍" },
      { metric: "100%", label: "Cobertura de cuentas", icon: "🏦" },
      { metric: "Remoto", label: "Modalidad de auditoría", icon: "🌐" },
    ],
    tools: ["Excel", "SAP", "Power Query", "Análisis Financiero"],
    keyInsight: "La automatización permitió realizar auditorías remotas con el mismo nivel de detalle que las presenciales, identificando fondos no contabilizados por S/ 7,200.",
  },
];

const SERVICES = [
  {
    icon: "📊",
    name: "Automatización de Reportes",
    desc: "Transformo procesos manuales de Excel en flujos automatizados que se actualizan solos.",
  },
  {
    icon: "📈",
    name: "Dashboards Operacionales",
    desc: "Dashboards interactivos en Power BI para que veas tu negocio en tiempo real.",
  },
  {
    icon: "🔄",
    name: "Conciliación de Datos",
    desc: "Cruzo información entre sistemas para detectar errores, discrepancias y oportunidades.",
  },
  {
    icon: "🧹",
    name: "Limpieza y Estandarización",
    desc: "Unifico datos dispersos en múltiples archivos en una fuente única y confiable.",
  },
];

function AnimatedNumber({ value, suffix = "", prefix = "" }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const num = parseInt(value.replace(/[^0-9]/g, ""));
    if (isNaN(num) || num === 0) { setDisplay(value); return; }
    const dur = 1200;
    const steps = 40;
    const inc = num / steps;
    let current = 0;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      current = Math.min(Math.round(inc * step), num);
      setDisplay(prefix + current.toLocaleString() + suffix);
      if (step >= steps) clearInterval(timer);
    }, dur / steps);
    return () => clearInterval(timer);
  }, [visible, value, suffix, prefix]);

  return <span ref={ref}>{visible ? display : "—"}</span>;
}

function MetricCard({ metric, label, icon, color, delay }) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: 12,
        padding: "20px 16px",
        textAlign: "center",
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
        border: `1px solid ${color}22`,
        animation: `fadeSlideUp 0.5s ease ${delay}s both`,
        minWidth: 0,
      }}
    >
      <div style={{ fontSize: 28, marginBottom: 6 }}>{icon}</div>
      <div style={{ fontSize: 28, fontWeight: 800, color, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.1 }}>
        <AnimatedNumber value={metric} />
      </div>
      <div style={{ fontSize: 12, color: "#64748B", marginTop: 6, fontWeight: 500, lineHeight: 1.3 }}>{label}</div>
    </div>
  );
}

function ToolBadge({ name, color }) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "4px 12px",
        borderRadius: 20,
        fontSize: 12,
        fontWeight: 600,
        background: `${color}15`,
        color,
        border: `1px solid ${color}30`,
        marginRight: 6,
        marginBottom: 6,
      }}
    >
      {name}
    </span>
  );
}

function CaseDetail({ c, onBack }) {
  return (
    <div style={{ animation: "fadeSlideUp 0.4s ease both" }}>
      <button
        onClick={onBack}
        style={{
          background: "none",
          border: "none",
          color: c.color,
          fontWeight: 700,
          cursor: "pointer",
          fontSize: 14,
          marginBottom: 20,
          padding: "8px 0",
          fontFamily: "'DM Sans', sans-serif",
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        ← Volver al portafolio
      </button>

      <div style={{
        background: c.bg,
        borderRadius: 16,
        padding: "24px 28px",
        marginBottom: 24,
        borderLeft: `4px solid ${c.color}`,
      }}>
        <span style={{
          display: "inline-block",
          background: c.color,
          color: "white",
          padding: "3px 10px",
          borderRadius: 6,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 1,
          marginBottom: 12,
        }}>{c.tag}</span>
        <h2 style={{ fontSize: 24, fontWeight: 800, color: c.color, margin: "0 0 8px", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.2 }}>
          {c.title}
        </h2>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", fontSize: 13, color: "#64748B" }}>
          <span>🏢 {c.client}</span>
          <span>🏭 {c.industry}</span>
          <span>📅 {c.duration}</span>
        </div>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
        gap: 12,
        marginBottom: 28,
      }}>
        {c.results.map((r, i) => (
          <MetricCard key={i} {...r} color={c.color} delay={i * 0.1} />
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 20, marginBottom: 24 }}>
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: c.color, margin: "0 0 8px", textTransform: "uppercase", letterSpacing: 0.5 }}>
            El Problema
          </h3>
          <p style={{ fontSize: 14, lineHeight: 1.7, color: "#334155", margin: 0 }}>{c.problem}</p>
        </div>
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: c.color, margin: "0 0 8px", textTransform: "uppercase", letterSpacing: 0.5 }}>
            La Solución
          </h3>
          <p style={{ fontSize: 14, lineHeight: 1.7, color: "#334155", margin: 0 }}>{c.solution}</p>
        </div>
      </div>

      <div style={{
        background: `linear-gradient(135deg, ${c.color}08, ${c.color}15)`,
        borderRadius: 12,
        padding: "16px 20px",
        marginBottom: 24,
        borderLeft: `3px solid ${c.accent}`,
      }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: c.color, marginBottom: 6 }}>💡 HALLAZGO CLAVE</div>
        <p style={{ fontSize: 14, lineHeight: 1.6, color: "#334155", margin: 0 }}>{c.keyInsight}</p>
      </div>

      <div>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#64748B", marginBottom: 8 }}>HERRAMIENTAS UTILIZADAS</div>
        {c.tools.map((t, i) => <ToolBadge key={i} name={t} color={c.color} />)}
      </div>
    </div>
  );
}

function CaseCard({ c, onClick, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "white",
        borderRadius: 14,
        padding: "22px 24px",
        cursor: "pointer",
        border: `1px solid ${hovered ? c.color : "#E2E8F0"}`,
        boxShadow: hovered ? `0 8px 25px ${c.color}20` : "0 1px 3px rgba(0,0,0,0.06)",
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-3px)" : "none",
        animation: `fadeSlideUp 0.5s ease ${index * 0.1}s both`,
      }}
    >
      <span style={{
        display: "inline-block",
        background: c.color,
        color: "white",
        padding: "3px 10px",
        borderRadius: 6,
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: 1,
        marginBottom: 12,
      }}>{c.tag}</span>
      <h3 style={{
        fontSize: 16,
        fontWeight: 700,
        color: "#1E293B",
        margin: "0 0 10px",
        fontFamily: "'DM Sans', sans-serif",
        lineHeight: 1.3,
      }}>{c.title}</h3>
      <div style={{ display: "flex", gap: 16, marginBottom: 14 }}>
        {c.results.slice(0, 2).map((r, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 18 }}>{r.icon}</span>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: c.color, fontFamily: "'DM Sans', sans-serif" }}>{r.metric}</div>
              <div style={{ fontSize: 10, color: "#94A3B8" }}>{r.label}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        {c.tools.slice(0, 3).map((t, i) => (
          <span key={i} style={{
            fontSize: 10,
            padding: "2px 8px",
            borderRadius: 10,
            background: `${c.color}10`,
            color: c.color,
            fontWeight: 600,
          }}>{t}</span>
        ))}
      </div>
      <div style={{
        marginTop: 14,
        fontSize: 12,
        fontWeight: 600,
        color: c.color,
        opacity: hovered ? 1 : 0.6,
        transition: "opacity 0.3s",
      }}>Ver caso completo →</div>
    </div>
  );
}

export default function Portfolio() {
  const [selected, setSelected] = useState(null);
  const [section, setSection] = useState("cases");

  const selectedCase = CASES.find((c) => c.id === selected);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#F8FAFC",
      fontFamily: "'DM Sans', -apple-system, sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,500;0,9..40,700;0,9..40,800;1,9..40,400&family=Playfair+Display:wght@700;800&display=swap');
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        * { box-sizing: border-box; }
      `}</style>

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)",
        backgroundSize: "200% 200%",
        animation: "gradientShift 8s ease infinite",
        padding: "40px 24px 36px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "radial-gradient(circle at 30% 50%, rgba(14,165,233,0.08) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(139,92,246,0.06) 0%, transparent 50%)",
        }} />
        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative" }}>
          <div style={{
            display: "inline-block",
            background: "rgba(14,165,233,0.15)",
            border: "1px solid rgba(14,165,233,0.25)",
            borderRadius: 8,
            padding: "4px 12px",
            fontSize: 11,
            fontWeight: 700,
            color: "#38BDF8",
            letterSpacing: 1.5,
            marginBottom: 16,
            textTransform: "uppercase",
          }}>
            Portafolio de Automatización
          </div>
          <h1 style={{
            fontSize: 32,
            fontWeight: 800,
            color: "white",
            margin: "0 0 4px",
            fontFamily: "'Playfair Display', serif",
            lineHeight: 1.15,
          }}>
            Claudio López Tantavilca
          </h1>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#38BDF8", marginBottom: 10 }}>
            Ingeniero Industrial · Especialista en Automatización de Procesos
          </div>
          <p style={{
            fontSize: 15,
            color: "#94A3B8",
            margin: "0 0 20px",
            lineHeight: 1.5,
            maxWidth: 550,
          }}>
            Transformo datos dispersos y procesos manuales en sistemas automatizados que ahorran tiempo, detectan errores y generan información accionable para tu negocio.
          </p>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap", fontSize: 13, color: "#CBD5E1" }}>
            <span>📍 Junín, Perú</span>
            <span>🎓 Universidad Continental</span>
            <span>🛠️ Excel · Power BI · Power Query</span>
          </div>
        </div>
      </div>

      {/* Nav Tabs */}
      <div style={{
        maxWidth: 800,
        margin: "0 auto",
        padding: "0 24px",
        display: "flex",
        gap: 0,
        borderBottom: "1px solid #E2E8F0",
        background: "white",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}>
        {[
          { key: "cases", label: "Casos de Éxito", count: 4 },
          { key: "services", label: "Servicios" },
          { key: "about", label: "Sobre Mí" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => { setSection(tab.key); setSelected(null); }}
            style={{
              background: "none",
              border: "none",
              borderBottom: section === tab.key ? "2px solid #0F172A" : "2px solid transparent",
              padding: "14px 20px",
              fontSize: 13,
              fontWeight: section === tab.key ? 700 : 500,
              color: section === tab.key ? "#0F172A" : "#94A3B8",
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.2s",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            {tab.label}
            {tab.count && (
              <span style={{
                background: section === tab.key ? "#0F172A" : "#E2E8F0",
                color: section === tab.key ? "white" : "#94A3B8",
                fontSize: 10,
                fontWeight: 700,
                padding: "1px 7px",
                borderRadius: 10,
              }}>{tab.count}</span>
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "28px 24px 60px" }}>

        {section === "cases" && !selectedCase && (
          <>
            {/* Impact Summary Bar */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: 12,
              marginBottom: 28,
              animation: "fadeSlideUp 0.4s ease both",
            }}>
              {[
                { val: "35,000+", label: "Registros procesados", color: "#0F766E" },
                { val: "95%", label: "Reducción de tiempo", color: "#7C3AED" },
                { val: "5", label: "Días → 20 minutos", color: "#DC2626" },
                { val: "4", label: "Proyectos completados", color: "#D97706" },
              ].map((s, i) => (
                <div key={i} style={{
                  background: "white",
                  borderRadius: 10,
                  padding: "14px 16px",
                  textAlign: "center",
                  borderTop: `3px solid ${s.color}`,
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: s.color, fontFamily: "'DM Sans', sans-serif" }}>
                    <AnimatedNumber value={s.val} />
                  </div>
                  <div style={{ fontSize: 11, color: "#64748B", fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: 16,
            }}>
              {CASES.map((c, i) => (
                <CaseCard key={c.id} c={c} onClick={() => setSelected(c.id)} index={i} />
              ))}
            </div>
          </>
        )}

        {section === "cases" && selectedCase && (
          <CaseDetail c={selectedCase} onBack={() => setSelected(null)} />
        )}

        {section === "services" && (
          <div style={{ animation: "fadeSlideUp 0.4s ease both" }}>
            <h2 style={{
              fontSize: 22,
              fontWeight: 800,
              color: "#0F172A",
              margin: "0 0 6px",
              fontFamily: "'Playfair Display', serif",
            }}>¿Cómo puedo ayudar a tu negocio?</h2>
            <p style={{ fontSize: 14, color: "#64748B", margin: "0 0 24px", lineHeight: 1.6 }}>
              Cada servicio se adapta al tamaño y presupuesto de tu empresa. Trabajo con las herramientas que ya usas (Excel, hojas de cálculo) y las potencio.
            </p>
            <div style={{ display: "grid", gap: 14 }}>
              {SERVICES.map((s, i) => (
                <div key={i} style={{
                  background: "white",
                  borderRadius: 12,
                  padding: "20px 24px",
                  display: "flex",
                  gap: 16,
                  alignItems: "flex-start",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                  border: "1px solid #F1F5F9",
                  animation: `fadeSlideUp 0.4s ease ${i * 0.08}s both`,
                }}>
                  <div style={{ fontSize: 32, flexShrink: 0 }}>{s.icon}</div>
                  <div>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: "#0F172A", margin: "0 0 4px" }}>{s.name}</h3>
                    <p style={{ fontSize: 13, color: "#64748B", margin: 0, lineHeight: 1.5 }}>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: 28,
              background: "linear-gradient(135deg, #0F172A, #1E293B)",
              borderRadius: 14,
              padding: "24px 28px",
              color: "white",
            }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 8px" }}>¿Cómo trabajo?</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginTop: 16 }}>
                {[
                  { step: "01", title: "Diagnóstico", desc: "Entiendo tu proceso actual y dónde está el dolor" },
                  { step: "02", title: "Propuesta", desc: "Te presento una solución con precio fijo y plazo definido" },
                  { step: "03", title: "Implementación", desc: "Construyo la solución y te capacito para usarla" },
                  { step: "04", title: "Soporte", desc: "Te acompaño para ajustes y mejoras continuas" },
                ].map((p, i) => (
                  <div key={i} style={{ animation: `fadeSlideUp 0.4s ease ${i * 0.1}s both` }}>
                    <div style={{ fontSize: 24, fontWeight: 800, color: "#38BDF8", fontFamily: "'DM Sans', sans-serif" }}>{p.step}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{p.title}</div>
                    <div style={{ fontSize: 12, color: "#94A3B8", lineHeight: 1.4 }}>{p.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {section === "about" && (
          <div style={{ animation: "fadeSlideUp 0.4s ease both" }}>
            <h2 style={{
              fontSize: 22,
              fontWeight: 800,
              color: "#0F172A",
              margin: "0 0 20px",
              fontFamily: "'Playfair Display', serif",
            }}>Sobre Mí</h2>

            <div style={{
              background: "white",
              borderRadius: 14,
              padding: "24px 28px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              marginBottom: 20,
            }}>
              <p style={{ fontSize: 14, lineHeight: 1.8, color: "#334155", margin: "0 0 16px" }}>
                Soy Ingeniero Industrial por la Universidad Continental, con especialización en automatización de procesos operativos y análisis de datos. Mi experiencia principal ha sido en el sector de aviación, realizando auditorías internas para un operador aeroportuario nacional con presencia en múltiples estaciones a nivel Perú.
              </p>
              <p style={{ fontSize: 14, lineHeight: 1.8, color: "#334155", margin: 0 }}>
                Mi enfoque es práctico: tomo los datos que tu empresa ya genera (en Excel, en papel, en cualquier sistema) y los convierto en información útil y automatizada. No necesitas comprar software costoso ni cambiar tus procesos de un día para otro — trabajo con lo que ya tienes y lo potencio.
              </p>
            </div>

            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#64748B", marginBottom: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>
              Stack Técnico
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
              {[
                { name: "Excel Avanzado", level: "Experto" },
                { name: "Power Query", level: "Experto" },
                { name: "Power BI + DAX", level: "Avanzado" },
                { name: "Office Scripts", level: "Avanzado" },
                { name: "SAP (módulo FI)", level: "Intermedio" },
                { name: "Análisis Estadístico", level: "Avanzado" },
                { name: "Automatización Web", level: "Intermedio" },
              ].map((t, i) => (
                <div key={i} style={{
                  background: "white",
                  border: "1px solid #E2E8F0",
                  borderRadius: 10,
                  padding: "8px 14px",
                  display: "flex",
                  flexDirection: "column",
                  animation: `fadeSlideUp 0.3s ease ${i * 0.05}s both`,
                }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>{t.name}</span>
                  <span style={{ fontSize: 10, color: "#94A3B8", fontWeight: 500 }}>{t.level}</span>
                </div>
              ))}
            </div>

            <div style={{
              background: "linear-gradient(135deg, #0F766E10, #0F766E05)",
              borderRadius: 12,
              padding: "20px 24px",
              borderLeft: "3px solid #0F766E",
              marginBottom: 20,
            }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#0F766E", marginBottom: 8 }}>📩 ¿Conversamos?</div>
              <p style={{ fontSize: 13, color: "#334155", margin: "0 0 16px", lineHeight: 1.6 }}>
                Si tu empresa pierde horas en procesos manuales con datos, probablemente puedo ayudarte. El diagnóstico inicial es sin costo — conversamos, entiendo tu situación y te digo si puedo aportar valor.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <a href="https://wa.me/51980443485?text=Hola%20Claudio%2C%20vi%20tu%20portafolio%20y%20me%20interesa%20saber%20m%C3%A1s%20sobre%20tus%20servicios%20de%20automatizaci%C3%B3n" target="_blank" rel="noopener noreferrer" style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  background: "#25D366", color: "white", padding: "10px 20px",
                  borderRadius: 10, textDecoration: "none", fontSize: 13,
                  fontWeight: 700, border: "none", cursor: "pointer",
                  transition: "transform 0.2s", width: "fit-content",
                }}>
                  💬 Escríbeme por WhatsApp
                </a>
                <a href="tel:+51980443485" style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  background: "#0F766E", color: "white", padding: "10px 20px",
                  borderRadius: 10, textDecoration: "none", fontSize: 13,
                  fontWeight: 700, cursor: "pointer", width: "fit-content",
                }}>
                  📞 Llámame: 980 443 485
                </a>
                <a href="mailto:clopeztantavilca@gmail.com" style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  background: "#1E293B", color: "white", padding: "10px 20px",
                  borderRadius: 10, textDecoration: "none", fontSize: 13,
                  fontWeight: 700, cursor: "pointer", width: "fit-content",
                }}>
                  ✉️ clopeztantavilca@gmail.com
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/51980443485?text=Hola%20Claudio%2C%20vi%20tu%20portafolio%20y%20me%20interesa%20saber%20m%C3%A1s%20sobre%20tus%20servicios%20de%20automatizaci%C3%B3n"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: "#25D366",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 15px rgba(37,211,102,0.4)",
          zIndex: 50,
          textDecoration: "none",
          fontSize: 28,
          transition: "transform 0.2s",
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >
        💬
      </a>
    </div>
  );
}