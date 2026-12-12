import { decode, escape } from './changelog-data.mjs';

// Translate sentences as units. Only the original HTML may supply markup.
const inline = /<(code|strong)>.*?<\/\1>/gs;
export function localize(html, lookup) {
  return html.split(/(<(?!code>|strong>|\/code>|\/strong>)[^>]+>)/).map((part, i) => {
    if (i % 2) return part;
    part = part.replace(/<strong>([^<]+)<\/strong>/g, (tag, label) => {
      if (!/[a-z]/i.test(label)) return tag;
      const translated = lookup(decode(label));
      return translated ? '<strong>' + escape(translated) + '</strong>' : tag;
    });
    if (!/[a-z]/i.test(part.replace(inline, ''))) return part;
    const saved = [];
    const source = part.trim();
    const key = decode(source.replace(inline, tag => '{' + saved.push(tag) + '}'));
    const value = lookup(key);
    if (!value) return part;
    const indexes = [...value.matchAll(/\{(\d+)\}/g)].map(m => +m[1]).sort((a,b) => a-b);
    if (indexes.length !== saved.length || indexes.some((n,i) => n !== i+1)) throw Error('Invalid placeholders: ' + key);
    return part.replace(source, () => escape(value).replace(/\{(\d+)\}/g, (_, n) => saved[n-1]));
  }).join('');
}
