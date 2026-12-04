import { tenders } from "@/data/mock";
import { Pack } from "./Pack";

export const dynamicParams = false;

export function generateStaticParams() {
  return tenders.filter((t) => t.match !== "notEligible").map((t) => ({ id: t.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Pack id={id} />;
}
