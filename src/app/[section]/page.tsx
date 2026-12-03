import { notFound } from "next/navigation";
import Portfolio from "@/components/Portfolio";
import { sectionFromPath } from "@/content/sections";

// /about, /experience, /projects, /skills, /contact: the same page, opened at that section.
// Its canonical URL stays "/" (set in the layout), so search engines see a single page.
// Any other path is a 404.
export const dynamic = "force-dynamic";

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const id = sectionFromPath(`/${section}`);
  if (!id) notFound();

  // Jump to the section as soon as the HTML is parsed, without the smooth scroll.
  const jump = `(function(){var r=document.documentElement,s=r.style.scrollBehavior;r.style.scrollBehavior="auto";var t=document.getElementById(${JSON.stringify(id)});if(t)t.scrollIntoView();r.style.scrollBehavior=s;})();`;

  return (
    <>
      <Portfolio />
      <script dangerouslySetInnerHTML={{ __html: jump }} />
    </>
  );
}
