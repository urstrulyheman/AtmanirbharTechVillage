import { notFound } from "next/navigation";
import CrudConsole from "../../crud-console";
import { isModuleResource, moduleLabel, moduleResources } from "../../module-catalog";

export function generateStaticParams() {
  return moduleResources.map(slug => ({ slug }));
}

export default async function ModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isModuleResource(slug)) notFound();
  return <main className="moduleRoute">
    <nav aria-label="Breadcrumb"><a href="/">← आत्मनिर्भर ग्राम</a><span>/</span><strong>{moduleLabel(slug)}</strong></nav>
    <CrudConsole embedded initialResource={slug}/>
  </main>;
}
