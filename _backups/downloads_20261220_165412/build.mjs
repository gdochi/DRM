import { mkdir, readdir, readFile, rm, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadChangelogs } from "./changelog-data.mjs";
import { checkKoreanScripts, checkTerms, localize } from "./changelog-i18n.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "src");
const contentDir = path.join(root, "content");
const distDir = path.join(root, "dist");
const assetsDir = path.join(distDir, "assets");
const mediaDir = path.join(srcDir, "media");
const distMediaDir = path.join(assetsDir, "media");
const modLogoDir = path.join(root, "_modLogo");
const distModLogoDir = path.join(assetsDir, "mod-logos");

const config = JSON.parse(await readFile(path.join(root, "site.config.json"), "utf8"));
const publishedReleases = JSON.parse(await readFile(path.join(contentDir, "changelogs", "published.json"), "utf8"));
const changelogs = await loadChangelogs(path.join(contentDir, "changelogs"), publishedReleases);
config.translations = {};
for (const locale of ["pt", "es", "fr"]) {
  config.translations[locale] = JSON.parse(await readFile(path.join(srcDir, "locales", `${locale}.json`), "utf8"));
}
const captureManifest = JSON.parse(await readFile(path.join(srcDir, "guide-environments.json"), "utf8")).captures;
const docsByLocale = {};
const notesByLocale = {};

for (const locale of Object.keys(config.locales || {})) {
  docsByLocale[locale] = await loadLocale(locale);
  if (locale === "en") continue;
  const dictionary = JSON.parse(await readFile(path.join(contentDir, "changelog-translations", locale + ".json"), "utf8"));
  if (locale === "ko") checkKoreanScripts(dictionary);
  const missing = new Set();
  notesByLocale[locale] = changelogs.map(({ html }) => localize(html, key => {
    if (Object.hasOwn(dictionary, key) && dictionary[key]?.trim()) {
      const value = dictionary[key];
      if (process.argv.includes("--strict-changelogs")) checkTerms(locale, key, value);
      for (const version of key.match(/\d+(?:\.\d+){2,}/g) || []) {
        if (!value.includes(version)) throw Error(`${locale}: missing ${version} in ${key}`);
      }
      return value;
    }
    missing.add(key);
    return null;
  }));
  if (missing.size) {
    console.warn(locale, "Missing changelog translations, using English:", [...missing]);
    if (process.argv.includes("--strict-changelogs")) throw Error("Incomplete changelog translations");
  }
}

await rm(distDir, { recursive: true, force: true });
await mkdir(assetsDir, { recursive: true });

const assetVersion = Date.now().toString(36);
const bootstrapLocale = config.fallbackLocale || "en";
config.localeFiles = {};
for (const [locale, documents] of Object.entries(docsByLocale)) {
  if (locale === bootstrapLocale) continue;
  const filename = `docs-${locale}.js`;
  config.localeFiles[locale] = `assets/${filename}?v=${assetVersion}`;
  await writeFile(path.join(assetsDir, filename), [
    `window.DRM_DOCS_DATA[${JSON.stringify(locale)}] = ${JSON.stringify(documents)};`,
    `(window.DOCHI_NOTES ||= {})[${JSON.stringify(locale)}] = ${JSON.stringify(notesByLocale[locale])};`,
    ""
  ].join("\n"), "utf8");
}
let template = await readFile(path.join(srcDir, "template.html"), "utf8");
template = template
  .replace(/<html lang="[^"]*">/, `<html lang="${escapeAttr(config.defaultLocale || "ko")}">`)
  .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${escapeAttr(config.description)}" />`)
  .replace(/<title>.*<\/title>/, `<title>${escapeHtml(config.title)}</title>`)
  .replace(/\.\/assets\/styles\.css(?:\?v=[^"]*)?/g, `./assets/styles.css?v=${assetVersion}`)
  .replace(/\.\/assets\/docs-data\.js(?:\?v=[^"]*)?/g, `./assets/docs-data.js?v=${assetVersion}`)
  .replace(/\.\/assets\/changelogs\.js(?:\?v=[^"]*)?/g, `./assets/changelogs.js?v=${assetVersion}`)
  .replace(/\.\/assets\/app\.js(?:\?v=[^"]*)?/g, `./assets/app.js?v=${assetVersion}`);

await writeFile(path.join(distDir, "index.html"), template, "utf8");
await copyFile(path.join(srcDir, "styles.css"), path.join(assetsDir, "styles.css"));
await copyFile(path.join(srcDir, "app.js"), path.join(assetsDir, "app.js"));
await writeFile(path.join(assetsDir, "changelogs.js"), `window.DOCHI_CHANGELOGS = ${JSON.stringify(changelogs)};\n`, "utf8");
await copyDirectory(mediaDir, distMediaDir);
await copyDirectory(modLogoDir, distModLogoDir);
await writeFile(
  path.join(assetsDir, "docs-data.js"),
  `window.DRM_DOCS_CONFIG = ${JSON.stringify(config)};\nwindow.DRM_DOCS_DATA = ${JSON.stringify({ [bootstrapLocale]: docsByLocale[bootstrapLocale] })};\n`,
  "utf8"
);

console.log(`Built ${Object.values(docsByLocale).flat().length} documents into ${path.relative(root, distDir)}`);

async function loadLocale(locale) {
  const localeDir = path.join(contentDir, locale);
  let files = [];
  try {
    files = (await readdir(localeDir)).filter((file) => file.endsWith(".md")).sort();
  } catch {
    return [];
  }

  const docs = [];
  for (const file of files) {
    const raw = await readFile(path.join(localeDir, file), "utf8");
    const { data, body } = parseFrontMatter(raw);
    if (data.hiddenNav) continue;
    const slug = data.slug || file.replace(/^\d+-/, "").replace(/\.md$/, "");
    validatePublishedRelease(data, slug, `${locale}/${file}`);
    const rendered = renderMarkdown(body, slug);
    const captureEnvironments = [...new Map([...rendered.html.matchAll(/<(?:img\b[^>]*\bsrc|video\b[^>]*\bposter)="([^"]+)"/g)]
      .map(match => captureManifest[match[1]])
      .filter(Boolean)
      .map(capture => [`${capture.loader}/${capture.minecraft}`, { loader: capture.loader, minecraft: capture.minecraft }])).values()];
    docs.push({
      slug,
      title: data.title || titleFromSlug(slug),
      order: Number(data.order || 999),
      description: data.description || "",
      tags: Array.isArray(data.tags) ? data.tags : [],
      product: data.product || "core",
      category: data.category || "General",
      section: data.section || data.category || "general",
      hiddenNav: Boolean(data.hiddenNav),
      status: data.status || "Draft",
      version: data.version || "",
      releaseVersion: data.releaseVersion || "",
      curseForgeFiles: data.curseForgeFiles || [],
      audience: data.audience || "",
      sourcePath: path.relative(root, path.join(localeDir, file)).replace(/\\/g, "/"),
      translationSource: data.translationSource || "",
      translationMethod: data.translationMethod || "",
      html: rendered.html,
      headings: rendered.headings,
      captureEnvironments,
      searchText: stripMarkdown(body)
    });
  }

  return docs.sort((a, b) => a.order - b.order);
}

function validatePublishedRelease(data, slug, source) {
  const history = data.section === "releases" || /(?:release|current-update|battleworks-update|^version-)/.test(slug);
  if (!history) return;
  const product = data.product === "mwent" ? "dochi-minigames" : (data.product || "core");
  const project = publishedReleases.projects.find(project => project.product === product);
  const version = data.releaseVersion || data.version;
  const files = project?.files.filter(file => file.version === version) || [];
  if (!files.length) throw new Error(`Changelog version has no verified CurseForge upload: ${source} (${version})`);
  if (data.releaseVersion && data.version !== data.releaseVersion) {
    throw new Error(`Changelog version must match its verified releaseVersion: ${source}`);
  }
  if (data.product !== "mwent" && !data.releaseVersion) {
    throw new Error(`Changelogs must declare releaseVersion: ${source}`);
  }
  if (data.releaseVersion && (!Array.isArray(data.curseForgeFiles) || !data.curseForgeFiles.length)) {
    throw new Error(`Changelogs must list verified curseForgeFiles: ${source}`);
  }
  if ((data.curseForgeFiles || []).some(id => !files.some(file => file.id === Number(id)))) {
    throw new Error(`Changelog contains a file from another version or project: ${source}`);
  }
}

async function copyDirectory(source, target) {
  let entries = [];
  try {
    entries = await readdir(source, { withFileTypes: true });
  } catch {
    return;
  }

  await mkdir(target, { recursive: true });
  for (const entry of entries) {
    const from = path.join(source, entry.name);
    const to = path.join(target, entry.name);
    if (entry.isDirectory()) {
      await copyDirectory(from, to);
    } else if (entry.isFile()) {
      await copyFile(from, to);
    }
  }
}

function parseFrontMatter(raw) {
  const normalized = raw.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) return { data: {}, body: normalized };
  const end = normalized.indexOf("\n---\n", 4);
  if (end === -1) return { data: {}, body: normalized };
  const yaml = normalized.slice(4, end).trim();
  const body = normalized.slice(end + 5).trim();
  const data = {};
  let activeList = null;

  for (const line of yaml.split("\n")) {
    if (!line.trim()) continue;
    const listMatch = line.match(/^\s*-\s+(.+)$/);
    if (listMatch && activeList) {
      data[activeList].push(parseScalar(listMatch[1]));
      continue;
    }
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) continue;
    const [, key, value] = match;
    if (value === "") {
      data[key] = [];
      activeList = key;
    } else {
      data[key] = parseScalar(value);
      activeList = null;
    }
  }

  return { data, body };
}

function parseScalar(value) {
  const trimmed = value.trim();
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1);
  }
  if (/^\d+$/.test(trimmed)) return Number(trimmed);
  if (trimmed === "true") return true;
  if (trimmed === "false") return false;
  return trimmed;
}

function renderMarkdown(markdown, docSlug) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const headings = [];
  const html = [];
  const paragraph = [];
  let i = 0;
  let headingCount = 0;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    html.push(`<p>${renderInline(paragraph.join(" "))}</p>`);
    paragraph.length = 0;
  };

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      flushParagraph();
      i += 1;
      continue;
    }

    if (trimmed.startsWith("```")) {
      flushParagraph();
      const lang = trimmed.slice(3).trim();
      const code = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        code.push(lines[i]);
        i += 1;
      }
      i += 1;
      html.push(`<pre><code${lang ? ` class="language-${escapeAttr(lang)}"` : ""}>${escapeHtml(code.join("\n"))}</code></pre>`);
      continue;
    }

    const imageMatch = trimmed.match(/^!\[([^\]]*)\]\(([^\s)]+)(?:\s+"([^"]*)")?\)$/);
    if (imageMatch) {
      flushParagraph();
      const [, alt, source, caption] = imageMatch;
      if (/\.mp4$/i.test(source)) {
        const href = videoSource(source);
        const dimensions = captureManifest[href];
        if (!alt || !dimensions?.poster || !dimensions?.webm) throw new Error(`Incomplete guide video: ${source}`);
        const poster = imageSource(dimensions.poster);
        const webm = videoSource(dimensions.webm);
        const steps = dimensions.steps;
        const stepData = steps?.length ? ` data-guide-steps="${escapeAttr(JSON.stringify(steps))}"` : "";
        const stepPanel = steps?.length ? `<div class="doc-video-step" lang="ko"><strong data-step-title>${escapeHtml(`${String(steps[0].step).padStart(2, "0")} / ${steps.length}  ${steps[0].title}`)}</strong><p data-step-body>${escapeHtml(steps[0].body)}</p></div>` : "";
        html.push(`<figure class="doc-video"${stepData}>${stepPanel}<video controls autoplay loop muted playsinline preload="metadata" width="${dimensions.width}" height="${dimensions.height}" poster="${escapeAttr(poster)}" aria-label="${escapeAttr(alt)}"><source src="${escapeAttr(webm)}" type="video/webm" /><source src="${escapeAttr(href)}" type="video/mp4" /><a href="${escapeAttr(href)}">${escapeHtml(alt)}</a></video>${caption ? `<figcaption>${renderInline(caption)}</figcaption>` : ""}</figure>`);
        i += 1;
        continue;
      }
      const href = imageSource(source);
      const dimensions = captureManifest[href];
      html.push(`<figure class="doc-image"><a href="${escapeAttr(href)}" target="_blank" rel="noreferrer"><img src="${escapeAttr(href)}" alt="${escapeAttr(alt)}"${dimensions ? ` width="${dimensions.width}" height="${dimensions.height}"` : ""} loading="lazy" decoding="async" /></a>${caption ? `<figcaption>${renderInline(caption)}</figcaption>` : ""}</figure>`);
      i += 1;
      continue;
    }

    const calloutMatch = trimmed.match(/^:::(note|tip|warning|danger)\s*(.*)$/);
    if (calloutMatch) {
      flushParagraph();
      const [, type, title] = calloutMatch;
      const body = [];
      i += 1;
      while (i < lines.length && lines[i].trim() !== ":::") {
        body.push(lines[i]);
        i += 1;
      }
      i += 1;
      const inner = renderMarkdown(body.join("\n"), `${docSlug}-callout-${i}`).html;
      html.push(`<aside class="callout ${type}">${title ? `<div class="callout-title">${escapeHtml(title)}</div>` : ""}${inner}</aside>`);
      continue;
    }

    const headingMatch = trimmed.match(/^(#{2,4})\s+(.+)$/);
    if (headingMatch) {
      flushParagraph();
      const level = headingMatch[1].length;
      const text = stripInlineSyntax(headingMatch[2]);
      headingCount += 1;
      const id = `${docSlug}-${slugify(text) || `section-${headingCount}`}`;
      headings.push({ level, id, text });
      html.push(`<h${level} id="${id}">${renderInline(headingMatch[2])}</h${level}>`);
      i += 1;
      continue;
    }

    if (isTableStart(lines, i)) {
      flushParagraph();
      const tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i].trim());
        i += 1;
      }
      html.push(renderTable(tableLines));
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      flushParagraph();
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i += 1;
      }
      html.push(`<ul>${items.map((item) => `<li>${renderInline(item)}</li>`).join("")}</ul>`);
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      flushParagraph();
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      html.push(`<ol>${items.map((item) => `<li>${renderInline(item)}</li>`).join("")}</ol>`);
      continue;
    }

    if (trimmed.startsWith(">")) {
      flushParagraph();
      const quote = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quote.push(lines[i].trim().replace(/^>\s?/, ""));
        i += 1;
      }
      html.push(`<blockquote>${quote.map((item) => `<p>${renderInline(item)}</p>`).join("")}</blockquote>`);
      continue;
    }

    if (/^---+$/.test(trimmed)) {
      flushParagraph();
      html.push("<hr />");
      i += 1;
      continue;
    }

    paragraph.push(trimmed);
    i += 1;
  }

  flushParagraph();
  return { html: html.join("\n"), headings };
}

function videoSource(source) {
  // Videos ship with the site, including when hosted under a Pages subpath.
  if (/^(?:\.\/)?assets\/media\/[A-Za-z0-9_./-]+\.(?:mp4|webm)$/i.test(source)
    && !source.split("/").includes("..")) return source;
  throw new Error(`Invalid document video URL: ${source}`);
}

function imageSource(source) {
  // Keep local images relative so the same build works under a GitHub Pages subpath.
  if (/^(?:\.\/)?assets\/media\/[A-Za-z0-9_./-]+\.(?:png|jpe?g|webp|gif|svg)$/i.test(source)
    && !source.split("/").includes("..")) return source;
  if (/^https:\/\//i.test(source)) {
    const url = new URL(source);
    if (!url.username && !url.password) return source;
  }
  throw new Error(`Invalid document image URL: ${source}`);
}

function isTableStart(lines, index) {
  if (!lines[index]?.trim().startsWith("|")) return false;
  const next = lines[index + 1]?.trim();
  return Boolean(next && /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(next));
}

function renderTable(lines) {
  const rows = lines
    .filter((_, index) => index !== 1)
    .map((line) => line.replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim()));
  const [head, ...body] = rows;
  return `<div class="table-wrap"><table><thead><tr>${head.map((cell) => `<th>${renderInline(cell)}</th>`).join("")}</tr></thead><tbody>${body.map((row) => `<tr>${row.map((cell) => `<td>${renderInline(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function renderInline(value) {
  const code = [];
  let text = String(value).replace(/`([^`]+)`/g, (_, match) => {
    code.push(`<code>${escapeHtml(match)}</code>`);
    return `\u0000CODE${code.length - 1}\u0000`;
  });
  text = escapeHtml(text);
  text = text.replace(/\[(.+?)\]\((.+?)\)/g, (_, label, href) => `<a href="${escapeAttr(href)}" target="_blank" rel="noreferrer">${escapeHtml(label)}</a>`);
  text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/\*(.+?)\*/g, "<em>$1</em>");
  text = text.replace(/\u0000CODE(\d+)\u0000/g, (_, index) => code[Number(index)] || "");
  return text;
}

function stripInlineSyntax(value) {
  return String(value)
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[(.+?)\]\((.+?)\)/g, "$1")
    .replace(/[\*_>#]/g, "")
    .trim();
}

function stripMarkdown(value) {
  return String(value)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/:::(note|tip|warning|danger)[\s\S]*?:::/g, " ")
    .replace(/!\[([^\]]*)\]\([^\s)]+(?:\s+"[^"]*")?\)/g, "$1")
    .replace(/\[(.+?)\]\((.+?)\)/g, "$1")
    .replace(/[#>*_`|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9가-힣\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function titleFromSlug(slug) {
  return slug
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (match) => match.toUpperCase());
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/`/g, "&#96;");
}
