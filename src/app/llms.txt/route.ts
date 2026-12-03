// /llms.txt: a plain Markdown summary of the page for AI assistants and answer engines
// (https://llmstxt.org). Built from profile.ts at build time, so it matches the page.

import { about, education, experience, profile, projectGroups, skills } from "@/content/profile";

export const dynamic = "force-static";

function body() {
  const lines: string[] = [
    `# ${profile.name}`,
    "",
    `> ${profile.description}`,
    "",
    `Based in ${profile.location}. Website: ${profile.siteUrl}`,
    "",
    "## About",
    "",
    ...about.paragraphs.flatMap((p) => [p, ""]),
    "## Experience",
    "",
  ];

  for (const r of experience) {
    const where = [r.org, r.location].filter(Boolean).join(", ");
    lines.push(`### ${r.role}, ${where} (${r.period})`, "");
    if (r.note) lines.push(`${r.note}.`, "");
    lines.push(...r.points.map((p) => `- ${p}`), "");
  }

  lines.push("## Projects", "");
  for (const group of projectGroups) {
    lines.push(`### ${group.title.replace(/^@\s*/, "At ")}`, "", group.intro, "");
    for (const p of group.projects) {
      const name = p.links?.length ? `[${p.title}](${p.links[0].href})` : p.title;
      lines.push(`- **${name}**: ${p.kind}. ${p.points.join(" ")}`);
      if (p.install) lines.push(`  Install: \`${p.install}\``);
    }
    lines.push("");
  }

  lines.push("## Skills", "", ...skills.map((s) => `- ${s.category}: ${s.items.join(", ")}`), "");

  lines.push(
    "## Education",
    "",
    `${education.degree}, ${education.school} (${education.period}). ${education.grade}.`,
    "",
    "## Contact",
    "",
    `- Email: ${profile.email}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- GitHub: ${profile.github}`,
    `- ${profile.company.name}: ${profile.company.url}`,
    "",
  );

  return lines.join("\n");
}

export function GET() {
  return new Response(body(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
