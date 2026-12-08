import { ImageResponse } from "next/og";
import { companyConfig } from "@/config/company";

export const alt =
  "La Oveja — servicios informáticos e IA para empresas del Levante Almeriense";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  // Cuatro pares T568B, tres puertos por capa: el panel de la portada.
  const ports = ["#2C64B0", "#E2702B", "#2E9455", "#8A5A38"].flatMap(
    (color) => [color, color, color],
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#CDD1CE",
        color: "#121416",
        padding: 72,
      }}
    >
      <div
        style={{
          display: "flex",
          alignSelf: "flex-start",
          fontSize: 18,
          letterSpacing: 4,
          background: "#121416",
          color: "#F7F7F2",
          padding: "8px 14px",
          fontFamily: "monospace",
        }}
      >
        LA OVEJA IT · LEVANTE ALMERIENSE
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.02 }}>
          Infraestructura e IA para empresas
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 28,
            color: "#454B48",
            maxWidth: 860,
          }}
        >
          {companyConfig.tagline}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          gap: 14,
          background: "#121416",
          padding: "18px 22px",
        }}
      >
        {ports.map((color, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              width: 56,
              height: 40,
              border: "2px solid #3a4044",
              borderBottom: `8px solid ${color}`,
            }}
          />
        ))}
      </div>
    </div>,
    size,
  );
}
