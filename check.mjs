// Says if the website would take a post, so that a fault is found before the push:  node check.mjs posts/<name>.md
// The rules are a copy of website/scripts/take-post.mjs in the repository of the website, which looks again and decides.
import { readFileSync } from 'node:fs';

const file = process.argv[2] ?? '';
const stop = (why) => { console.error(`Refused: ${why.replace(/\s+/g, ' ')}`); process.exit(1); };
const refuse = (what, found) => found && stop(`The post may not have ${what}: ${found[0].slice(0, 80)}`);

// Named is what may be there. Everything else is refused, so a trick nobody thought of is refused too.
const drawn = 'figure|figcaption|div|span|b|i|p|ul|ol|li|dl|dt|dd|br|svg|g|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|defs|linearGradient|stop';
const names = 'class|style|role|aria-hidden|aria-label|viewBox|preserveAspectRatio|xmlns|id|d|x|y|x1|y1|x2|y2|cx|cy|r|rx|ry|width|height|points|transform|offset|fill|fill-opacity|fill-rule|stroke|stroke-width|stroke-opacity|stroke-linecap|stroke-linejoin|stroke-dasharray|stop-color|stop-opacity|opacity|text-anchor|font-size|font-weight';
const tag = (tags, more = '') => new RegExp(`</?(?:${tags})(?:\\s+(?:(?:${names})="[^"<>&]*"${more}))*\\s*/?>`, 'g');

// A style may not load anything, hide something behind an escape, a comment or a quote, lie over the page, or touch more than the drawing.
// It leaves <> in its place, which no tag can hold. Taken out without it, a style inside a tag would hide what it does to that tag.
const css = (text) => refuse('this in a style', text.match(/\\|<|\/\*|\/\/|@(?!media )|url\((?!#)|image-set|position|z-index/i));
const styles = (text) => text.replace(/^<style>\n([^]*?)\n<\/style>$/gm, (_, inside) => {
  css(inside);
  refuse('a quote in a style', inside.match(/["'][^]{0,60}/));
  for (const [, selector] of inside.matchAll(/([^{};]*)\{/g)) for (const part of selector.split(',')) {
    if (!/^\s*(?:@media [^]*|(?:\.read )?\.drawing(?![\w-])(?:[^~+()[\]\s>]|\([\w.-]+\))*(?:\s*|[\s>]+(?![\s>+])(?:[^~()[\]]|\([\w.-]+\))*))$/.test(part)) refuse('a style for more than .drawing', [part.trim()]);
  }
  return '<>';
});
const rest = (text, tags) => text.replace(tags, '').replace(/^<>$/gm, '').match(/<[^]{0,60}/);
const attributes = (text, tags) => { for (const [found] of text.matchAll(tags)) for (const [, value] of found.matchAll(/\s(?!href=)[\w-]+="([^"]*)"/g)) if (value !== 'http://www.w3.org/2000/svg') css(value); };

if (!/^(?:.*\/)?posts\/[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(file)) stop(`This is not the name of a post: ${file}`);
const post = readFileSync(file, 'utf8');
const text = styles(post);
attributes(text, tag(drawn));
refuse('this tag', rest(text, tag(drawn)));
refuse('a letter written as a code', post.match(/&(?:#|[a-z]+;)|\\[xuU][0-9a-f]/i));
refuse('a picture from a file', post.match(/!\[[^]{0,60}/));
refuse('a link that is not to https or this site', post.match(/\]\((?!\/(?![/\\])|https:\/\/|#)[^]{0,60}|\]:[^]{0,60}/));

// The fields at the top. The build of the website reads them as YAML, where text without quotes breaks at a colon.
const [, top] = post.match(/^---\n([^]*?)\n---\n/) ?? stop('The post does not begin with its fields between two lines of ---.');
const field = /^(?:(title|description|answer): (?:"[^"\\]+"|[A-Za-z](?:(?!: |:$| #).)*)|(date|updated): \d{4}-\d\d-\d\d|(sources):|  - \{ name: "[^"\\]+", address: "https:\/\/[^"\\\s]+" \})$/;
const seen = top.split('\n').map((line) => { const found = line.match(field) ?? stop(`This line at the top is not as it should be, or needs double quotes: ${line.slice(0, 120)}`); return found[1] ?? found[2] ?? found[3] ?? 'source'; });
for (const one of ['title', 'description', 'answer', 'date', 'sources']) if (!seen.includes(one)) stop(`The field ${one} is missing.`);
for (const one of new Set(seen)) if (one !== 'source' && seen.indexOf(one) !== seen.lastIndexOf(one)) stop(`The field ${one} is there twice.`);
if (seen.indexOf('source') !== seen.indexOf('sources') + 1 || seen.slice(seen.indexOf('source'), seen.lastIndexOf('source') + 1).some((one) => one !== 'source')) stop('The sources do not stand under the field sources.');
console.log('The post is fine.');
