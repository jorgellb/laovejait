import { cue } from "@/components/graphics/maquette-parts";

/* ── Pregunta con fuentes ────────────────────────────────────────────
   La pregunta baja a tres documentos; dos tienen un fragmento que
   responde y se subraya, el tercero no aporta y se queda apagado. Los dos
   fragmentos bajan juntos como contexto y la respuesta los cita. */

type Doc = {
  x: number;
  title: string;
  page?: string;
  /** Renglón que responde a la pregunta, si lo hay. */
  hit?: number;
};

const docs: Doc[] = [
  { x: 20, title: "Manual X-200", page: "pág. 12", hit: 3 },
  { x: 160, title: "Tarifas 2026", page: "pág. 4", hit: 1 },
  { x: 300, title: "Contrato marco" },
];

const DOC_Y = 100;
const DOC_W = 120;
const DOC_H = 118;
const rows = [96, 84, 92, 70, 88, 60];
const rowY = (index: number) => DOC_Y + 36 + index * 12;

function Sheet({ doc, index }: { doc: Doc; index: number }) {
  const { x } = doc;
  const fold = 14;
  return (
    <g className="pl-drop" style={cue(0.7 + index * 0.12)}>
      <g className={doc.hit === undefined ? "rg-off" : undefined}>
        <path
          className="rg-card"
          d={`M${x} ${DOC_Y}H${x + DOC_W - fold}L${x + DOC_W} ${DOC_Y + fold}V${DOC_Y + DOC_H}H${x}Z`}
        />
        <path
          className="rg-fold"
          d={`M${x + DOC_W - fold} ${DOC_Y}V${DOC_Y + fold}H${x + DOC_W}`}
        />
        <text className="mt-tag rg-title" x={x + 12} y={DOC_Y + 21}>
          {doc.title}
        </text>
        {doc.hit === undefined ? null : (
          <rect
            className="rg-mark pl-pop"
            style={cue(1.6 + index * 0.2, 0.5)}
            x={x + 7}
            y={rowY(doc.hit) - 4.5}
            width={DOC_W - 14}
            height={10}
            rx={3}
          />
        )}
        {rows.map((width, row) => (
          <rect
            key={row}
            className={row === doc.hit ? "rg-bar rg-bar-hit" : "rg-bar"}
            x={x + 12}
            y={rowY(row) - 2}
            width={width * ((DOC_W - 24) / 96)}
            height={4}
            rx={2}
          />
        ))}
      </g>
      <text
        className="mt-tag pl-fade"
        style={cue(1.7 + index * 0.2, 0.4)}
        x={x + 12}
        y={DOC_Y + DOC_H - 9}
      >
        {doc.page ?? "No responde"}
      </text>
    </g>
  );
}

export function RagSources() {
  return (
    <svg
      className="mt-svg h-auto w-full overflow-visible"
      viewBox="0 0 440 360"
      aria-hidden="true"
    >
      <g className="pl-drop" style={cue(0)}>
        <path
          className="rg-ask"
          d="M36 14H404A16 16 0 0 1 420 30V44A16 16 0 0 1 404 60H74L56 72V60H36A16 16 0 0 1 20 44V30A16 16 0 0 1 36 14Z"
        />
        <text className="mt-tag rg-on-ask" x={38} y={32}>
          Pregunta
        </text>
        <text className="rg-text" x={38} y={50}>
          ¿Cuánta garantía tiene el modelo X-200?
        </text>
      </g>

      {docs.map((doc, index) => (
        <path
          key={doc.title}
          className="rg-thread pl-draw"
          pathLength={100}
          style={cue(0.45 + index * 0.08, 0.5)}
          d={`M220 72V84H${doc.x + DOC_W / 2}V${DOC_Y}`}
        />
      ))}

      {docs.map((doc, index) => (
        <Sheet key={doc.title} doc={doc} index={index} />
      ))}

      <path
        className="rg-thread rg-thread-hot pl-draw"
        pathLength={100}
        style={cue(2.15, 0.5)}
        d="M80 218V244H220"
      />
      <path
        className="rg-thread rg-thread-hot pl-draw"
        pathLength={100}
        style={cue(2.2, 0.5)}
        d="M220 218V262"
      />
      <text className="mt-tag pl-fade" style={cue(2.4, 0.4)} x={232} y={247}>
        Contexto · 2 fragmentos
      </text>

      <g className="pl-drop" style={cue(2.75)}>
        <rect
          className="rg-answer"
          x={20}
          y={262}
          width={400}
          height={88}
          rx={16}
        />
        <text className="mt-tag" x={38} y={283}>
          Respuesta
        </text>
        <text className="rg-text" x={38} y={303}>
          Dos años de garantía; ampliarla a tres cuesta 89 €.
        </text>
      </g>
      <g className="pl-pop" style={cue(3.25, 0.5)}>
        <rect
          className="rg-chip"
          x={38}
          y={316}
          width={150}
          height={20}
          rx={10}
        />
        <text className="rg-cite" x={113} y={329.5} textAnchor="middle">
          [1] Manual X-200, p. 12
        </text>
      </g>
      <g className="pl-pop" style={cue(3.4, 0.5)}>
        <rect
          className="rg-chip"
          x={196}
          y={316}
          width={146}
          height={20}
          rx={10}
        />
        <text className="rg-cite" x={269} y={329.5} textAnchor="middle">
          [2] Tarifas 2026, p. 4
        </text>
      </g>
    </svg>
  );
}
