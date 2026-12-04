import { getProjects } from "./projects";

/** Returns a check that is false for links to project pages left out of this build (drafts in production). */
export async function liveLinks() {
  const ids = new Set((await getProjects()).map((p) => p.id));
  return (href?: string) => {
    if (!href) return false;
    const m = href.match(/^\/projects\/([^/#?]+)/);
    return !m || ids.has(m[1]);
  };
}
