import { notFound } from "next/navigation";
import { MunicipalityTemplate } from "@/components/coverage/MunicipalityTemplate";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getMunicipality,
  municipalities,
} from "@/data/municipalities";
import { municipalityMetadata } from "@/lib/metadata";
import { municipalityGraph } from "@/lib/schema";

export const dynamicParams = false;

type MunicipalityPageProps = {
  params: Promise<{ municipio: string }>;
};

export function generateStaticParams() {
  return municipalities.map((item) => ({ municipio: item.slug }));
}

export async function generateMetadata({
  params,
}: MunicipalityPageProps) {
  const { municipio } = await params;
  const data = getMunicipality(municipio);
  if (!data) return {};
  return municipalityMetadata(data);
}

export default async function MunicipalityPage({
  params,
}: MunicipalityPageProps) {
  const { municipio } = await params;
  const data = getMunicipality(municipio);
  if (!data) notFound();

  return (
    <>
      <JsonLd data={municipalityGraph(data)} />
      <MunicipalityTemplate municipality={data} />
    </>
  );
}
