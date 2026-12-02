const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const { existsSync, readFileSync, writeFileSync } = require('node:fs');
const { createRequire } = require('node:module');
const { basename, join, resolve } = require('node:path');
const { parseArgs } = require('node:util');

const options = Object.fromEntries(['fork', 'groups', 'products', 'prices', 'prior-prices', 'species', 'output'].map(name => [name, { type: 'string' }]));
const { values } = parseArgs({ options });
for (const name of Object.keys(options)) assert(values[name], 'Missing --' + name);
const fork = resolve(values.fork);
const ts = createRequire(join(fork, 'package.json'))('typescript');
assert(ts.createSourceFile, 'Install the fork’s TypeScript compiler dependency');
const git = (...args) => execFileSync('git', ['-C', fork, ...args], { encoding: 'utf8' }).trim();
const hash = (bytes, algorithm = 'sha256') => createHash(algorithm).update(bytes).digest('hex');
const marketCommit = '031d0e0a32c0e97655237bec01f73e00e09e7e46';
const speciesCommit = 'a0bad27a1c9d97667a3e7f863f55a6a557b1d6cb';
const priorArchiveUrl = 'https://raw.githubusercontent.com/landonrroy/pokefolio-data/11bc7c240a8008b92ed040a06ab70c0ffca09257/data/2026/prices-2026-03-01.tar.gz';
const expectedHashes = {
  groups: '899604f1d9ae8af4801eb624d698f8ced454d5e58cb1c8168d7bb0842c7aba20',
  products: '1ac5c968254faf6e9edba62b2bddc386e631d914c7060e99730de001f57598c4',
  prices: 'e468650158ce83ab22787d868942c47620093b727b5176cd47a1924bab3ba41a',
  'prior-prices': '7d6118a91604dba81c38bc405aac86731c1b6b844bd0c4751efc08df373414f2',
  species: 'dccdc3dfaae50ab69802b97eeeb7418d5aadf00664366d0c91f73c02345850ce',
};
function readSnapshot(kind) {
  const bytes = readFileSync(values[kind]);
  assert.equal(hash(bytes), expectedHashes[kind], 'Wrong or incomplete ' + kind + ' snapshot');
  if (kind === 'species') return bytes.toString('utf8');
  const data = JSON.parse(bytes);
  assert(data.success === true && data.errors.length === 0);
  if (kind !== 'prior-prices') assert(data.categoryId === 85 && data.slim === 3 && data.kind === kind);
  return data.results;
}

const names = new Map();
const [header, ...speciesRows] = readSnapshot('species').trimEnd().split(/\r?\n/u);
assert.equal(header, 'pokemon_species_id,local_language_id,name,genus');
for (const row of speciesRows) {
  const fields = /^(\d+),(\d+),("(?:[^"]|"")*"|[^",]*),/u.exec(row);
  assert(fields, 'Invalid species translation CSV row');
  const [, dexId, language, encodedName] = fields;
  const name = encodedName.startsWith('"') ? encodedName.slice(1, -1).replaceAll('""', '"') : encodedName;
  if (!names.has(+dexId)) names.set(+dexId, {});
  names.get(+dexId)[language] = name;
}
const trainerBytes = readFileSync(join(__dirname, 'jp151-trainer-names.json'));
const trainerNames = new Map();
for (const entry of JSON.parse(trainerBytes)) {
  for (const localId of entry.localIds) {
    assert(!trainerNames.has(localId));
    trainerNames.set(localId, entry);
  }
}
const normalizeTitle = value => value.normalize('NFC').replaceAll('’', "'");
function marketTitle(card, localId) {
  if (card.category !== 'Pokemon') {
    const trainer = trainerNames.get(localId);
    return trainer && trainer.category === card.category && trainer.name === card.name.ja ? trainer.english : null;
  }
  if (card.dexId?.length !== 1 || !card.name.ja || (card.suffix && card.suffix !== 'EX')) return null;
  const dex = card.dexId[0];
  const species = names.get(dex);
  const suffix = card.suffix === 'EX' ? 'ex' : '';
  if (!species?.[9] || ![1, 11].some(lang => species[lang] && species[lang] + suffix === card.name.ja)) return null;
  const english = { 'Nidoran♀': 'Nidoran F', 'Nidoran♂': 'Nidoran M' }[species[9]] ?? species[9];
  return normalizeTitle(english + (suffix ? ' ex' : ''));
}

const [group] = readSnapshot('groups').filter(item => item.groupId === 23599);
assert(group?.abbreviation === 'SV2a' && group.name === 'SV2a: Pokemon Card 151' && group.publishedOn.startsWith('2023-06-16'));
const products = readSnapshot('products')['23599'];
const prices = readSnapshot('prices')['23599'];
assert.equal(products.length, 520);
assert.equal(prices.length, 519);
const byNumber = new Map();
for (const product of products) {
  assert(!product.groupId || product.groupId === 23599);
  if (!/^\d{3}\/165$/u.test(product.number ?? '')) continue;
  const entries = byNumber.get(product.number) ?? [];
  entries.push(product);
  byNumber.set(product.number, entries);
}
// Prices can disappear when a listing sells out. A price row in either complete
// release snapshot establishes its subtype. Conflicting observations disqualify the product.
const priorPrices = readSnapshot('prior-prices');
assert.equal(priorPrices.length, 507);
const subtypes = new Map();
for (const price of [...prices, ...priorPrices]) {
  const entries = subtypes.get(price.productId) ?? new Set();
  entries.add(price.subTypeName);
  subtypes.set(price.productId, entries);
}

function properties(node) {
  assert(ts.isObjectLiteralExpression(node), 'Expected a source object literal');
  const values = new Map();
  for (const entry of node.properties) {
    assert(ts.isPropertyAssignment(entry) && (ts.isIdentifier(entry.name) || ts.isStringLiteral(entry.name)), 'Dynamic source property');
    assert(!values.has(entry.name.text), 'Duplicate source property ' + entry.name.text);
    values.set(entry.name.text, entry.initializer);
  }
  return values;
}
function literal(node) {
  if (ts.isStringLiteral(node)) return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (node.kind === ts.SyntaxKind.TrueKeyword || node.kind === ts.SyntaxKind.FalseKeyword) return node.kind === ts.SyntaxKind.TrueKeyword;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(literal);
  return Object.fromEntries([...properties(node)].map(([key, value]) => [key, literal(value)]));
}
function sourceRecord(pathname, sourceText, name, type, wantedKeys) {
  const source = ts.createSourceFile(pathname, sourceText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  assert.equal(source.parseDiagnostics.length, 0, 'Invalid TS source in ' + pathname);
  const [stmt] = source.statements.filter(stmt => ts.isVariableStatement(stmt) && stmt.declarationList.declarations.some(declaration => declaration.name.text === name));
  assert(stmt?.declarationList.declarations.length === 1, 'Expected a single ' + name + ' declaration');
  const declaration = stmt.declarationList.declarations[0];
  assert.equal(declaration.type?.getText(source), type);
  const members = properties(declaration.initializer);
  if (name === 'card') {
    assert(ts.isIdentifier(members.get('set')) && members.get('set').text === 'Set');
    assert(source.statements.some(stmt => ts.isImportDeclaration(stmt) && stmt.importClause?.name?.text === 'Set' && stmt.moduleSpecifier.text === '../SV2a'));
  }
  return Object.fromEntries(wantedKeys.filter(key => members.has(key)).map(key => [key, literal(members.get(key))]));
}
const seriesDirectory = 'data-asia/SV/SV2a';
const tree = git('ls-tree', '-r', 'HEAD', seriesDirectory).split('\n');
assert.equal(tree.length, 210);
function verifiedSource(pathname, expected) {
  const bytes = readFileSync(join(fork, pathname));
  const gitBlob = 'blob ' + bytes.length + '\0';
  assert.equal(hash(Buffer.concat([Buffer.from(gitBlob), bytes]), 'sha1'), expected, 'Changed source ' + pathname);
  return bytes.toString('utf8');
}
const setFile = 'data-asia/SV/SV2a.ts';
const set = sourceRecord(setFile, verifiedSource(setFile, git('rev-parse', 'HEAD:' + setFile)), 'set', 'Set', ['id', 'name', 'cardCount', 'releaseDate']);
assert(set.id === 'SV2a' && set.name.ja === 'ポケモンカード151' && set.cardCount.official === 165 && set.releaseDate.ja === '2023-06-16');

const finishRules = new Map([
  ['normal/', ['', 'Normal']], ['holo/', ['', 'Holofoil']],
  ['reverse/pokeball', [' (Poke Ball Pattern)', 'Holofoil']],
  ['reverse/masterball', [' (Master Ball Pattern)', 'Holofoil']],
]);
const decisions = new Map();
function skip(reason) { decisions.set(reason, (decisions.get(reason) ?? 0) + 1); }
const found = [];
for (const line of tree) {
  const [, blob, pathname] = /^100644 blob ([\da-f]{40})\t(data-asia\/SV\/SV2a\/\d{3}\.ts)$/u.exec(line) ?? [];
  assert(pathname, 'Unexpected file in source release');
  const source = verifiedSource(pathname, blob);
  const localId = basename(pathname, '.ts');
  const card = sourceRecord(pathname, source, 'card', 'Card', ['name', 'category', 'dexId', 'suffix', 'variants', 'thirdParty']);
  const title = marketTitle(card, localId);
  if (!title) { skip('card-without-localized-name-proof'); continue; }
  if (!Array.isArray(card.variants)) { skip('card-without-explicit-printing-list'); continue; }
  if (card.thirdParty?.tcgplayer) { skip('card-already-has-market-id'); continue; }
  const signature = variant => JSON.stringify([variant.type, variant.foil ?? '', variant.size ?? 'standard', variant.subtype ?? '', (variant.stamp ?? []).slice().sort()]);
  const sourceCounts = frequencies(card.variants.filter(v => !v.languages || v.languages.includes('ja')).map(signature));
  for (const variant of card.variants) {
    if (variant.languages && !variant.languages.includes('ja')) { skip('non-japanese-variant'); continue; }
    if (sourceCounts.get(signature(variant)) !== 1) { skip('duplicate-source-printing'); continue; }
    if (variant.thirdParty?.tcgplayer) { skip('variant-already-has-market-id'); continue; }
    if (Object.keys(variant).some(key => !['type', 'foil', 'size', 'thirdParty', 'languages'].includes(key)) || (variant.size && variant.size !== 'standard')) {
      skip('unsupported-print-qualifier'); continue;
    }
    const finish = finishRules.get(variant.type + '/' + (variant.foil ?? ''));
    if (!finish) { skip('unsupported-finish'); continue; }
    const [suffix, subtype] = finish;
    const number = localId + '/165';
    const allowed = new Set([title + suffix, title + ' - ' + number + suffix]);
    const candidates = (byNumber.get(number) ?? []).filter(entry => allowed.has(normalizeTitle(entry.name)));
    const match = candidates[0];
    if (candidates.length !== 1 || subtypes.get(match.productId)?.size !== 1 || !subtypes.get(match.productId).has(subtype)) {
      skip('market-title-or-subtype-not-unique'); continue;
    }
    const identity = Object.fromEntries(Object.entries(variant).filter(([key]) => ['type', 'foil', 'size'].includes(key)));
    found.push({ language: 'ja', setId: 'SV2a', localId, name: card.name.ja, variant: identity, productId: match.productId, marketTitle: match.name });
  }
}
function frequencies(items) {
  const counts = new Map();
  for (const value of items) counts.set(value, (counts.get(value) ?? 0) + 1);
  return counts;
}
const productCounts = frequencies(found.map(row => row.productId));
const variantKey = row => [row.localId, row.variant.type, row.variant.foil ?? '', row.variant.size ?? 'standard'].join('/');
const variantCounts = frequencies(found.map(variantKey));
const entries = found.filter(row => {
  if (productCounts.get(row.productId) === 1 && variantCounts.get(variantKey(row)) === 1) return true;
  skip('source-or-market-identity-collision');
  return false;
});
const encoded = entries.map(row => JSON.stringify(row) + '\n').join('');
const marketFiles = Object.fromEntries(['groups', 'products', 'prices'].map(kind => [kind, {
  sha256: expectedHashes[kind],
  url: 'https://raw.githubusercontent.com/thenotoriousJeremy/bindarr/' + marketCommit + '/bindarr/v3/85/' + kind,
}]));
const receipt = {
  sourceRepo: 'https://github.com/tcgpages/cards-database', forkCommit: git('rev-parse', 'HEAD'),
  sourceTree: git('rev-parse', 'HEAD:' + seriesDirectory), sourceCards: tree.length, marketCategory: 85, marketGroup: 23599,
  marketProducts: products.length, marketPrices: prices.length, marketFiles,
  priorPrices: { url: priorArchiveUrl, path: '2026-03-01/85/23599/prices', sha256: expectedHashes['prior-prices'], rows: priorPrices.length },
  speciesSource: 'https://github.com/PokeAPI/pokeapi/blob/' + speciesCommit + '/data/v2/csv/pokemon_species_names.csv',
  speciesSha256: expectedHashes.species, trainerNamesSha256: hash(trainerBytes),
  trainerSetListSource: 'https://bulbapedia.bulbagarden.net/wiki/151_(TCG)#Set_lists',
  qualifiedCards: new Set(entries.map(record => record.localId)).size, qualifiedPrintings: entries.length,
  byFinish: Object.fromEntries(frequencies(entries.map(row => row.variant.foil ?? row.variant.type))),
  skipped: Object.fromEntries(decisions), proofSha256: hash(encoded),
};
const output = resolve(values.output);
assert(!existsSync(output) && !existsSync(output + '.receipt.json'), 'Choose a new output path');
writeFileSync(output, encoded, { flag: 'wx' });
writeFileSync(output + '.receipt.json', JSON.stringify(receipt, null, 2) + '\n', { flag: 'wx' });
console.log(JSON.stringify({ qualifiedPrintings: entries.length, qualifiedCards: receipt.qualifiedCards, proofSha256: receipt.proofSha256 }));
