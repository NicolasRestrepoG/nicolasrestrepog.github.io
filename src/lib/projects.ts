import { getCollection } from "astro:content";

export async function getProjects() {
  const all = await getCollection("projects", ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}
