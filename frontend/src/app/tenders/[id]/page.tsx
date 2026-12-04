import { tenders } from "@/data/mock";
import { TenderCheck } from "./TenderCheck";

// Static export: every tender page is generated at build time.
export const dynamicParams = false;

export function generateStaticParams() {
  return tenders.map((t) => ({ id: t.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <TenderCheck id={id} />;
}
