import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';

const page = 'our-services/trustbridge-day-centre/index.html';
const html = readFileSync(page, 'utf8');
const text = (value) => value.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
assert.equal((html.match(/<h1[ >]/g) || []).length, 1, 'One main heading');
assert.equal(text(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]), 'Adult Day Centre in Derby');
assert.match(html, /<html lang="en-GB">/);
assert.match(html, /name="robots" content="noindex, nofollow"/);
assert.match(html, /rel="canonical" href="https:\/\/trustbridgecare\.co\.uk\/our-services\/trustbridge-day-centre\/"/);
assert.doesNotMatch(html, /data:image|file:\/\/|C:\\|coming soon|<form\b/i);
assert.match(html, /href="tel:\+441332340551"/);
assert.match(html, /href="mailto:daycentre@trustbridgecare\.co\.uk/);
for (const phrase of ['dementia', 'motor neurone disease (MND)', 'learning disabilities', 'companionship', 'personal care', 'Transport available', 'One-to-one support can be arranged', 'Where every day matters.']) {
  assert.ok(text(html).includes(phrase), `Confirmed copy: ${phrase}`);
}
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'Unique element IDs');
for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  const target = match[1];
  if (target.startsWith('#')) assert.ok(ids.includes(target.slice(1)), `Anchor ${target}`);
  else if (!/^(https:|tel:|mailto:)/.test(target)) {
    assert.ok(existsSync(resolve(dirname(page), target)), `Asset ${target}`);
  }
}
for (const img of html.matchAll(/<img\b[^>]*>/g)) {
  assert.match(img[0], /\balt="[^"]+"/, 'Descriptive image text');
  assert.match(img[0], /\bwidth="\d+"/, 'Explicit image width');
  assert.match(img[0], /\bheight="\d+"/, 'Explicit image height');
}
const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
const business = schemas.find(s => s['@type'] === 'LocalBusiness');
assert.equal(business.email, 'daycentre@trustbridgecare.co.uk');
assert.equal(business.address.postalCode, 'DE1 1UP');
assert.ok(text(html).includes(business.address.streetAddress));
const questions = [...html.matchAll(/<details><summary>(.*?)<\/summary><p>([\s\S]*?)<\/p><\/details>/g)];
const faq = schemas.find(s => s['@type'] === 'FAQPage');
assert.equal(faq.mainEntity.length, questions.length);
faq.mainEntity.forEach((q, index) => {
  assert.equal(q.name, text(questions[index][1]));
  assert.equal(q.acceptedAnswer.text, text(questions[index][2]));
});
console.log('Checks passed: route, content, metadata, structured answers, image assets and anchors.');
