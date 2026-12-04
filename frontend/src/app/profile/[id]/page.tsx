import { sections } from "@/data/egp";
import { SectionForm } from "./SectionForm";

export const dynamicParams = false;

export function generateStaticParams() {
  return sections.map((s) => ({ id: s.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SectionForm id={id} />;
}
