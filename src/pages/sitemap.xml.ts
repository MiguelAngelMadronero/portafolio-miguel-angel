import type { APIRoute } from 'astro';
import { work } from '../data/work';
import { projects } from '../data/projects';
import { menu, path } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const routes = [
    ...menu.map(([route]) => route),
    'contacto',
    ...work.map((item) => 'trabajo/' + item.slug),
    ...projects.map((item) => 'proyectos/' + item.slug),
  ];
  const urls = routes
    .map((route) => `<url><loc>${new URL(path(route), site).href}</loc></url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
