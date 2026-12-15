import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

// Reuse the production CV components and translations without starting a web server.
const vite = await createServer({
  configFile: false,
  appType: "custom",
  server: { middlewareMode: true, hmr: false, watch: null, ws: false },
  optimizeDeps: { noDiscovery: true },
  esbuild: { jsx: "automatic" }
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.tsx");
  const { buildProfileResume } = await vite.ssrLoadModule("/src/resume.builders.ts");
  const { cvPaths, languages, site, metaAttribute, pageMetadata } = await vite.ssrLoadModule("/src/seo.ts");
  const template = await readFile("dist/index.html", "utf8");
  const alternates = [...languages, "x-default"].map((lang) => createElement("link", {
    rel: "alternate", hrefLang: lang, href: site + cvPaths[lang === "x-default" ? "en" : lang]
  }));

  for (const lang of languages) {
    const resume = buildProfileResume("hybrid", lang, "extended");
    const page = pageMetadata(resume);
    const tags = [
      createElement("title", null, page.title),
      createElement("meta", { name: "author", content: resume.name }),
      createElement("link", { rel: "canonical", href: page.url }),
      ...alternates,
      ...Object.entries(page.metadata).map(([key, content]) =>
        createElement("meta", { [metaAttribute(key)]: key, content }))
    ].map((tag) => renderToStaticMarkup(tag)).join("\n    ");
    const json = JSON.stringify(page.structuredData).replaceAll("<", "\\u003c");
    const body = renderToStaticMarkup(createElement(App, { staticLang: lang }));
    const html = template
      .replace('<html lang="en">', `<html lang="${lang}">`)
      .replace(/<title>.*?<\/title>/, () => `${tags}\n    <script type="application/ld+json">${json}</script>`)
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
    if (!html.includes(page.url) || !html.includes(body)) throw new Error("Missing CV markup for " + lang);
    const directory = "dist" + cvPaths[lang];
    await mkdir(directory, { recursive: true });
    await writeFile(directory + "index.html", html);
  }

  const urls = languages.map((lang) => `  <url><loc>${site}${cvPaths[lang]}</loc></url>`).join("\n");
  await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`);
  await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
  console.log("Generated the English and Spanish CVs, sitemap.xml and robots.txt");
} finally {
  await vite.close();
}
