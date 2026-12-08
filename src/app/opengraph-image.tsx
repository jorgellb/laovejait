import { ImageResponse } from "next/og";
import { companyConfig } from "@/config/company";

export const alt =
  "La Oveja — servicios informáticos e IA para empresas del Levante Almeriense";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Paleta de la carta del Levante: porcelana, tinta y los pasteles por capa.
const ink = "#141925";
const layers = [
  { label: "Infraestructura", color: "#C9D7F6" },
  { label: "Redes", color: "#BFE7D7" },
  { label: "Ciberseguridad", color: "#DDD1F6" },
  { label: "Datos e IA", color: "#F6CDD6" },
];

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#F4F5F8",
        color: ink,
        padding: 72,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          alignSelf: "flex-start",
          fontSize: 18,
          letterSpacing: 4,
          background: "#C9D7F6",
          color: ink,
          padding: "10px 20px",
          borderRadius: 999,
          fontFamily: "monospace",
        }}
      >
        <div
          style={{ width: 10, height: 10, borderRadius: 999, background: ink }}
        />
        LA OVEJA IT · LEVANTE ALMERIENSE
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.0,
            letterSpacing: -2,
          }}
        >
          Infraestructura e IA para empresas
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 28,
            color: "#4A5164",
            maxWidth: 860,
          }}
        >
          {companyConfig.tagline}
        </div>
      </div>
      <div style={{ display: "flex", gap: 14 }}>
        {layers.map((layer) => (
          <div
            key={layer.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              background: layer.color,
              color: ink,
              fontSize: 24,
              padding: "14px 24px",
              borderRadius: 999,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: ink,
              }}
            />
            {layer.label}
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
