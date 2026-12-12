import { decode, escape } from './changelog-data.mjs';

// Placeholder indices are not quantities. Allow localized grouping in 4,096, etc.
function quantities(text) {
  return text.replace(/\{\d+\}/g, '').replace(/\b\d{1,3}(?:[,\.\u00a0\u202f ]\d{3})+\b/g,
    token => token.replace(/\D/g, '')).match(/\d+(?:\.\d+)*/g) || [];
}

export function checkTerms(locale, key, value) {
  const fail = token => { throw Error(`${locale}: missing ${token} in translation of ${key}`); };
  const numbers = quantities(value);
  for (const number of quantities(key)) {
    if (!numbers.includes(number)) fail(number);
  }
  const shortcuts = value.replace(/(?:Maj|Mayús)\+/g, 'Shift+');
  for (const token of key.match(/`[^`\n]+`|(?:Ctrl|Shift)\+\w+|Stock Ticker|JourneyMap|CobbleDollars|GeckoLib|Quark|WASD/g) || []) {
    if (!shortcuts.includes(token)) fail(token);
  }
  if (key.startsWith('- ') && key.includes('\n- ') && key.split('\n- ').length !== value.split('\n- ').length) {
    fail('list items');
  }
}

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
    const text = escape(value).replace(/\{(\d+)\}/g, (_, n) => saved[n-1]);
    if (key.startsWith('- ') && key.includes('\n- ')) {
      return part.replace(source, () => '<ul><li>' + text.slice(2).split('\n- ').join('</li><li>') + '</li></ul>');
    }
    return part.replace(source, () => text);
  }).join('');
}
