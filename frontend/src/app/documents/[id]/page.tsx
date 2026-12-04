import { docs } from "@/data/mock";
import { DocConfirm } from "./DocConfirm";

export const dynamicParams = false;

export function generateStaticParams() {
  return docs.map((d) => ({ id: d.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <DocConfirm id={id} />;
}
