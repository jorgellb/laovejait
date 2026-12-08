import { CorridorSpan, TwinPair } from "@/components/coverage/dossier-motion";
import { MunicipalityFigure } from "@/components/coverage/MunicipalityFigure";
import { MunicipalityMap } from "@/components/coverage/MunicipalityMap";
import {
  DossierCloser,
  DossierFaqs,
  DossierFocus,
  DossierHero,
  DossierNearby,
  DossierPanels,
  DossierSection,
  DossierStory,
} from "@/components/coverage/DossierChrome";
import { DossierOffice } from "@/components/coverage/DossierOffice";
import { MunicipalityMaintenance } from "@/components/coverage/MunicipalityMaintenance";
import { TechPanel } from "@/components/ui/GlowBorder";
import type { ComponentType } from "react";
import type { Municipality, MunicipalityLayout } from "@/data/municipalities";
import { formatGeoReadout } from "@/lib/web-mercator";

function VeraHub({ municipality }: { municipality: Municipality }) {
  return (
    <>
      <DossierHero
        municipality={municipality}
        media={<MunicipalityFigure municipality={municipality} priority />}
      />
      <DossierSection id="mapa">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <MunicipalityMap municipality={municipality} />
          <TechPanel>
            <DossierFocus municipality={municipality} variant="list" />
          </TechPanel>
        </div>
      </DossierSection>
      <DossierSection id="oficina">
        <DossierOffice municipality={municipality} />
      </DossierSection>
      <DossierSection id="mantenimiento">
        <MunicipalityMaintenance municipality={municipality} />
      </DossierSection>
      <DossierSection>
        <DossierStory municipality={municipality} />
        <div className="mt-10">
          <DossierPanels municipality={municipality} variant="grid" />
        </div>
      </DossierSection>
      <DossierNearby municipality={municipality} />
      <DossierFaqs municipality={municipality} />
      <DossierCloser municipality={municipality} />
    </>
  );
}

function MojacarSeason({ municipality }: { municipality: Municipality }) {
  return (
    <>
      <DossierHero municipality={municipality} />
      <DossierSection id="mapa" className="bg-background-secondary/40">
        <MunicipalityMap municipality={municipality} />
      </DossierSection>
      <DossierSection id="oficina">
        <DossierOffice municipality={municipality} />
      </DossierSection>
      <DossierSection id="mantenimiento">
        <MunicipalityMaintenance municipality={municipality} />
      </DossierSection>
      <DossierSection>
        <DossierPanels municipality={municipality} variant="grid" />
      </DossierSection>
      <DossierSection id="ficha">
        <MunicipalityFigure municipality={municipality} />
      </DossierSection>
      <DossierSection>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
          <DossierStory municipality={municipality} />
          <DossierFocus municipality={municipality} variant="cards" />
        </div>
      </DossierSection>
      <DossierNearby municipality={municipality} mapFirst />
      <DossierFaqs municipality={municipality} />
      <DossierCloser municipality={municipality} />
    </>
  );
}

function GarruchaWatch({ municipality }: { municipality: Municipality }) {
  return (
    <>
      <DossierHero municipality={municipality} />
      <DossierSection id="operativa" className="py-12">
        <DossierFocus municipality={municipality} variant="rail" />
      </DossierSection>
      <DossierSection id="oficina">
        <DossierOffice municipality={municipality} />
      </DossierSection>
      <DossierSection id="mantenimiento">
        <MunicipalityMaintenance municipality={municipality} />
      </DossierSection>
      <DossierSection id="ficha">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <MunicipalityFigure municipality={municipality} priority />
          <div>
            <DossierStory municipality={municipality} />
            <div className="mt-8">
              <DossierPanels municipality={municipality} variant="stack" />
            </div>
          </div>
        </div>
      </DossierSection>
      <DossierSection id="mapa">
        <MunicipalityMap municipality={municipality} />
      </DossierSection>
      <DossierNearby municipality={municipality} />
      <DossierFaqs municipality={municipality} />
      <DossierCloser municipality={municipality} />
    </>
  );
}

function HuercalStack({ municipality }: { municipality: Municipality }) {
  return (
    <>
      <DossierHero
        municipality={municipality}
        media={
          <MunicipalityFigure
            municipality={municipality}
            priority
            sizes="(min-width: 1024px) 42vw, 100vw"
          />
        }
      />
      <DossierSection>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <DossierStory municipality={municipality} />
          <DossierPanels municipality={municipality} variant="timeline" />
        </div>
      </DossierSection>
      <DossierSection id="oficina">
        <DossierOffice municipality={municipality} />
      </DossierSection>
      <DossierSection id="mantenimiento">
        <MunicipalityMaintenance municipality={municipality} />
      </DossierSection>
      <DossierSection id="mapa">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <MunicipalityMap municipality={municipality} />
          <TechPanel>
            <DossierFocus municipality={municipality} variant="numbered" />
          </TechPanel>
        </div>
      </DossierSection>
      <DossierNearby municipality={municipality} />
      <DossierFaqs municipality={municipality} />
      <DossierCloser municipality={municipality} />
    </>
  );
}

function CuevasSpan({ municipality }: { municipality: Municipality }) {
  return (
    <>
      <DossierHero municipality={municipality} />
      <DossierSection id="mapa">
        <p className="tech-label mb-4">
          {formatGeoReadout(municipality.map.lat, municipality.map.lon)}
        </p>
        <MunicipalityMap municipality={municipality} />
      </DossierSection>
      <DossierSection>
        <DossierFocus municipality={municipality} variant="cards" />
      </DossierSection>
      <DossierSection id="oficina">
        <DossierOffice municipality={municipality} />
      </DossierSection>
      <DossierSection id="mantenimiento">
        <MunicipalityMaintenance municipality={municipality} />
      </DossierSection>
      <DossierSection id="ficha">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <DossierStory municipality={municipality} />
          <MunicipalityFigure municipality={municipality} />
        </div>
      </DossierSection>
      <DossierSection>
        <DossierPanels municipality={municipality} variant="split" />
      </DossierSection>
      <DossierNearby municipality={municipality} />
      <DossierFaqs municipality={municipality} />
      <DossierCloser municipality={municipality} />
    </>
  );
}

function PulpiTwin({ municipality }: { municipality: Municipality }) {
  return (
    <>
      <DossierHero municipality={municipality} />
      <DossierSection id="ficha">
        <TwinPair
          still={<MunicipalityFigure municipality={municipality} priority />}
          map={
            <div id="mapa">
              <MunicipalityMap municipality={municipality} />
            </div>
          }
        />
      </DossierSection>
      <DossierSection>
        <DossierPanels municipality={municipality} variant="grid" />
      </DossierSection>
      <DossierSection id="oficina">
        <DossierOffice municipality={municipality} />
      </DossierSection>
      <DossierSection id="mantenimiento">
        <MunicipalityMaintenance municipality={municipality} />
      </DossierSection>
      <DossierSection>
        <DossierStory municipality={municipality} />
        <div className="mt-10">
          <DossierFocus municipality={municipality} variant="numbered" />
        </div>
      </DossierSection>
      <DossierNearby municipality={municipality} mapFirst />
      <DossierFaqs municipality={municipality} />
      <DossierCloser municipality={municipality} />
    </>
  );
}

function CarbonerasDual({ municipality }: { municipality: Municipality }) {
  return (
    <>
      <DossierHero municipality={municipality} />
      <DossierSection>
        <DossierStory municipality={municipality} />
        <div className="mt-10">
          <DossierPanels municipality={municipality} variant="split" />
        </div>
      </DossierSection>
      <DossierSection id="oficina">
        <DossierOffice municipality={municipality} />
      </DossierSection>
      <DossierSection id="mantenimiento">
        <MunicipalityMaintenance municipality={municipality} />
      </DossierSection>
      <DossierSection id="mapa">
        <MunicipalityMap municipality={municipality} />
      </DossierSection>
      <DossierSection id="ficha">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <MunicipalityFigure municipality={municipality} />
          <TechPanel>
            <DossierFocus municipality={municipality} variant="list" />
          </TechPanel>
        </div>
      </DossierSection>
      <DossierNearby municipality={municipality} />
      <DossierFaqs municipality={municipality} />
      <DossierCloser municipality={municipality} />
    </>
  );
}

function AntasBaseline({ municipality }: { municipality: Municipality }) {
  return (
    <>
      <DossierHero municipality={municipality} />
      <DossierSection>
        <DossierPanels municipality={municipality} variant="split" />
      </DossierSection>
      <DossierSection id="oficina">
        <DossierOffice municipality={municipality} />
      </DossierSection>
      <DossierSection id="mantenimiento">
        <MunicipalityMaintenance municipality={municipality} />
      </DossierSection>
      <DossierSection id="mapa" className="py-12">
        <div className="space-y-6">
          <MunicipalityMap municipality={municipality} />
          <div id="ficha">
            <MunicipalityFigure municipality={municipality} />
          </div>
        </div>
      </DossierSection>
      <DossierSection>
        <DossierStory municipality={municipality} />
        <div className="mt-8 max-w-3xl">
          <DossierFocus municipality={municipality} variant="list" />
        </div>
      </DossierSection>
      <DossierNearby municipality={municipality} />
      <DossierFaqs municipality={municipality} />
      <DossierCloser municipality={municipality} />
    </>
  );
}

function TurreProfiles({ municipality }: { municipality: Municipality }) {
  return (
    <>
      <DossierHero municipality={municipality} />
      <DossierSection id="enfoque">
        <DossierPanels municipality={municipality} variant="grid" />
      </DossierSection>
      <DossierSection id="ficha">
        <MunicipalityFigure municipality={municipality} priority />
      </DossierSection>
      <DossierSection id="oficina">
        <DossierOffice municipality={municipality} />
      </DossierSection>
      <DossierSection id="mantenimiento">
        <MunicipalityMaintenance municipality={municipality} />
      </DossierSection>
      <DossierSection id="mapa">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <MunicipalityMap municipality={municipality} />
          <DossierFocus municipality={municipality} variant="cards" />
        </div>
      </DossierSection>
      <DossierSection>
        <DossierStory municipality={municipality} />
      </DossierSection>
      <DossierNearby municipality={municipality} />
      <DossierFaqs municipality={municipality} />
      <DossierCloser municipality={municipality} />
    </>
  );
}

function BedarScan({ municipality }: { municipality: Municipality }) {
  return (
    <>
      <DossierHero
        municipality={municipality}
        media={
          <div id="mapa">
            <MunicipalityMap municipality={municipality} />
          </div>
        }
      />
      <DossierSection>
        <DossierFocus municipality={municipality} variant="numbered" />
      </DossierSection>
      <DossierSection id="oficina">
        <DossierOffice municipality={municipality} />
      </DossierSection>
      <DossierSection id="mantenimiento">
        <MunicipalityMaintenance municipality={municipality} />
      </DossierSection>
      <DossierSection>
        <DossierStory municipality={municipality} prose />
        <div className="mt-10">
          <DossierPanels municipality={municipality} variant="stack" />
        </div>
      </DossierSection>
      <DossierNearby municipality={municipality} mapFirst />
      <DossierFaqs municipality={municipality} />
      <DossierCloser municipality={municipality} />
    </>
  );
}

function LubrinLetter({ municipality }: { municipality: Municipality }) {
  return (
    <>
      <DossierHero municipality={municipality} />
      <DossierSection id="operativa">
        <DossierStory municipality={municipality} prose />
        <div className="mt-10 max-w-3xl">
          <DossierPanels municipality={municipality} variant="stack" />
        </div>
      </DossierSection>
      <DossierSection id="oficina">
        <DossierOffice municipality={municipality} />
      </DossierSection>
      <DossierSection id="mantenimiento">
        <MunicipalityMaintenance municipality={municipality} />
      </DossierSection>
      <DossierSection id="ficha">
        <MunicipalityFigure municipality={municipality} />
      </DossierSection>
      <DossierSection>
        <DossierFocus municipality={municipality} variant="list" />
      </DossierSection>
      <DossierSection id="mapa">
        <MunicipalityMap municipality={municipality} />
      </DossierSection>
      <DossierNearby municipality={municipality} />
      <DossierFaqs municipality={municipality} />
      <DossierCloser municipality={municipality} />
    </>
  );
}

function GallardosCorridor({ municipality }: { municipality: Municipality }) {
  return (
    <>
      <DossierHero
        municipality={municipality}
        invert
        media={
          <div id="mapa">
            <MunicipalityMap municipality={municipality} />
          </div>
        }
      />
      <DossierSection>
        <CorridorSpan
          start={
            <DossierFocus municipality={municipality} variant="numbered" />
          }
          end={
            <div id="ficha">
              <MunicipalityFigure municipality={municipality} />
            </div>
          }
        />
      </DossierSection>
      <DossierSection id="oficina">
        <DossierOffice municipality={municipality} />
      </DossierSection>
      <DossierSection id="mantenimiento">
        <MunicipalityMaintenance municipality={municipality} />
      </DossierSection>
      <DossierSection>
        <DossierStory municipality={municipality} />
        <div className="mt-10">
          <DossierPanels municipality={municipality} variant="grid" />
        </div>
      </DossierSection>
      <DossierNearby municipality={municipality} />
      <DossierFaqs municipality={municipality} />
      <DossierCloser municipality={municipality} />
    </>
  );
}

const templates: Record<
  MunicipalityLayout,
  ComponentType<{ municipality: Municipality }>
> = {
  "vera-hub": VeraHub,
  "mojacar-season": MojacarSeason,
  "garrucha-watch": GarruchaWatch,
  "huercal-stack": HuercalStack,
  "cuevas-span": CuevasSpan,
  "pulpi-twin": PulpiTwin,
  "carboneras-dual": CarbonerasDual,
  "antas-baseline": AntasBaseline,
  "turre-profiles": TurreProfiles,
  "bedar-scan": BedarScan,
  "lubrin-letter": LubrinLetter,
  "gallardos-corridor": GallardosCorridor,
};

export function MunicipalityTemplate({
  municipality,
}: {
  municipality: Municipality;
}) {
  const View = templates[municipality.layout];
  return <View municipality={municipality} />;
}
