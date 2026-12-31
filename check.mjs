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
const css = (text) => refuse('this in a style', text.match(/\\|<|\/\*|\/\/|@(?!media )|url\((?!#)|image-set|position|z-index|\bfont(?:-family)?\s*:/i));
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

// A reader trusts what stands here, so a command may only read, and a link may only go to a site that is named. More are added here by hand.
const sites = ['carviston.com', 'apple.com', 'stackexchange.com', 'wikipedia.org', 'support.google.com', 'support.microsoft.com', 'support.mozilla.org',
  'eclecticlight.co', 'macrumors.com', '9to5mac.com', 'appleinsider.com', 'arstechnica.com', 'macworld.com', 'tidbits.com', 'sixcolors.com', 'mjtsai.com',
  'osxdaily.com', 'howtogeek.com', 'tomsguide.com', 'theverge.com', 'deepakness.com',
  'macpaw.com', 'daisydiskapp.com', 'mintstorage.app', 'omnigroup.com', 'freemacsoft.net', 'titanium-software.fr'];
const link = (found) => {
  const to = URL.parse(found);
  if (!to || to.protocol !== 'https:' || to.username || to.password || to.port || !sites.some((site) => to.hostname === site || to.hostname.endsWith(`.${site}`))) refuse('a link to a site that is not in its list', [found]);
  if (/\.(?:dmg|pkg|mpkg|zip|gz|tgz|xz|iso|app|sh|command|scpt|jar|mobileconfig|shortcut)$/i.test(decodeURIComponent(to.pathname))) refuse('a link to a download', [found]);
};
const reads = /^(?:(?:du|df|ls|ps|wc|head|tail|uptime|sw_vers|vm_stat|memory_pressure$|top -l|tmutil (?:list\w+|latestbackup|destinationinfo)|diskutil (?:list|info|apfs list)|system_profiler)(?: [\w~/.,:*%+ -]+)?|sort(?: -[hnrk\d]+)*|sysctl(?: -n)? [\w.]+)$/;
const place = /^(?!.*(?:\.\.| [~/]|\*.*\/|\/s?bin\b|\/MacOS\b))(?:[\w.@+-]+|(?:~|\/(?:Library|System|Users|Applications|Volumes|private|var|tmp))(?:\/(?:(?! -)[\w~/.,*+() -])*)?)$/i;
const reading = (line) => line.replace(/ 2>\/dev\/null/g, '').split('|').every((part) => reads.test(part.trim()));
const risky = /\b(?:sudo|curl|nscurl|wget|osascript|base64|xattr|csrutil|spctl|launchctl|chmod|chown|killall)\b|\b(?:rm|mv|cp|dd|rmdir|unlink|ditto|crontab)\s+(?:[-~/*"']|\w+=)|\bopen\s+-\w|\s-(?:delete|exec)\b|\beval\s+["'`$]|\bdiskutil\s+(?:apfs\s+)?(?:erase|delete|partition|reformat|zero|random|secure|unmount|resize)|\btmutil\s+(?:delete|disable|thin|set|remove)|\bdefaults\s+(?:write|delete)\b|\b(?:brew|npm|pip3?)\s+install\b|\|\s*(?:\/\S*\/)?(?:ba|z|da|k|c|tc)?sh\b|\b(?:ba|z)?sh\s+-c\b|\b(?:python3?|perl|ruby|node|php)\s+-[a-z]\b|\$\(/i;
const commands = (text, blocks, words) => {
  refuse('this command', text.match(new RegExp(`(?:${risky.source})[^]{0,40}`, 'i')));
  for (const line of blocks.flatMap((block) => block.split('\n'))) if (line.trim() && !reading(line)) refuse('a command that is not known to only read', [line.trim()]);
  for (const word of words) if (!place.test(word) && !reading(word)) refuse('this as code, only a name, a path or a command that reads', [word]);
};
const fence = /^ *(`{3,}|~{3,})[^\n]*\n([^]*?)\n *\1 *$/gm;
const written = (post, text) => {
  for (const [found] of post.matchAll(/https?:[^\s<>"`)\]]*/gi)) link(found);
  commands(post, [...text.matchAll(fence)].map(([, , block]) => block), [...text.replace(fence, '').matchAll(/`([^`]+)`/g)].map(([, word]) => word));
};

if (!/^(?:.*\/)?posts\/[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(file)) stop(`This is not the name of a post: ${file}`);
const post = readFileSync(file, 'utf8');
const text = styles(post);
attributes(text, tag(drawn));
refuse('this tag', rest(text, tag(drawn)));
refuse('a letter written as a code', post.match(/&(?:#|[a-z]+;)|\\[xuU][0-9a-f]/i));
refuse('a picture from a file', post.match(/!\[[^]{0,60}/));
refuse('a link that is not to https or this site', post.match(/\]\((?!\/(?![/\\])|https:\/\/|#)[^]{0,60}|\]:[^]{0,60}/));
written(post.replaceAll('xmlns="http://www.w3.org/2000/svg"', ''), text);

// The fields at the top. The build of the website reads them as YAML, where text without quotes breaks at a colon.
const [, top] = post.match(/^---\n([^]*?)\n---\n/) ?? stop('The post does not begin with its fields between two lines of ---.');
const field = /^(?:(title|description|answer): (?:"[^"\\]+"|[A-Za-z](?:(?!: |:$| #).)*)|(date|updated): \d{4}-\d\d-\d\d|(sources):|  - \{ name: "[^"\\]+", address: "https:\/\/[^"\\\s]+" \})$/;
const seen = top.split('\n').map((line) => { const found = line.match(field) ?? stop(`This line at the top is not as it should be, or needs double quotes: ${line.slice(0, 120)}`); return found[1] ?? found[2] ?? found[3] ?? 'source'; });
for (const one of ['title', 'description', 'answer', 'date', 'sources']) if (!seen.includes(one)) stop(`The field ${one} is missing.`);
for (const one of new Set(seen)) if (one !== 'source' && seen.indexOf(one) !== seen.lastIndexOf(one)) stop(`The field ${one} is there twice.`);
if (seen.indexOf('source') !== seen.indexOf('sources') + 1 || seen.slice(seen.indexOf('source'), seen.lastIndexOf('source') + 1).some((one) => one !== 'source')) stop('The sources do not stand under the field sources.');
console.log('The post is fine.');
