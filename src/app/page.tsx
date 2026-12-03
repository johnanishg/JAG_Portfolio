import Portfolio from "@/components/Portfolio";

// Render on the server for every request (full SSR) instead of prerendering at build time.
export const dynamic = "force-dynamic";

export default function Home() {
  return <Portfolio />;
}
