"""Revalidate a pinned tcgpages purchase catalog against original market rows and Japanese names."""
import argparse
import collections
import csv
import gzip
import hashlib
import json
import re
import unicodedata
from pathlib import Path


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def text(value):
    return ' '.join(unicodedata.normalize('NFKC', value).replace('’', "'").casefold().split())


def serial(value):
    return re.sub(r'\d+', lambda run: str(int(run[0])), value.strip().upper())


def release_alias(value):
    return re.sub(r'([a-z])0+(\d)', r'\1\2', value.lower().replace('.', 'pt'))


def species_names(path):
    names = collections.defaultdict(dict)
    with path.open(encoding='utf-8') as source:
        for row in csv.DictReader(source):
            names[row['pokemon_species_id']][row['local_language_id']] = row['name']
    by_name = collections.defaultdict(set)
    for translations in names.values():
        english = translations.get('9')
        if not english:
            continue
        for locale in ('1', '11'):
            if translations.get(locale):
                by_name[text(translations[locale])].add(english)
    return {key: next(iter(values)) for key, values in by_name.items() if len(values) == 1}


def english_names(name, lang, translations):
    if lang == 'en':
        return {text(name)}
    match = re.fullmatch(r'(.+?)(ex|gx|vmax|vstar|v|break)?', text(name))
    species = translations.get(match[1]) if match else None
    if not species:
        return set()
    suffix = match[2] or ''
    aliases = {species, {'Nidoran♀': 'Nidoran F', 'Nidoran♂': 'Nidoran M'}.get(species, species)}
    return {text(s + (' ' + suffix if suffix else '')) for s in aliases}


PATTERNS = {'pokeball': (' (Poke Ball Pattern)', 'pokeball'), 'masterball': (' (Master Ball Pattern)', 'masterball'),
            'mirrorholofoil': (' (Mirror Holofoil)', 'mirror')}
SUBTYPES = {'Normal': 'normal', 'Holofoil': 'holo', 'Reverse Holofoil': 'reverse'}


def release_matches(lang, set_id, group, collector, aliases):
    if lang == 'ja':
        return ':' in group['name'] and group['name'].split(':', 1)[0].casefold() == set_id.casefold()
    key = set_id
    if collector.upper().startswith(('GG', 'TG')):
        key += collector[:2]
    expected = aliases.get(str(group['groupId']))
    return bool(expected and release_alias(expected) == release_alias(key))


def market_files(directory, category, hashes):
    data = {}
    for kind in ('groups', 'prices', 'products'):
        name = f'{category}-{kind}.json'
        path = directory / name
        if digest(path) != hashes[name]:
            raise ValueError('Changed market source ' + name)
        doc = json.loads(path.read_bytes())
        if doc.get('success') is not True or doc['errors'] or (doc['categoryId'], doc['kind']) != (category, kind):
            raise ValueError('Unexpected market envelope ' + name)
        data[kind] = doc['results']
    groups = {str(g['groupId']): g for g in data['groups']}
    if set(data['products']) != set(groups) or set(data['prices']) != set(groups):
        raise ValueError('Incomplete marketplace release group inventory')
    products = {}
    subtypes = collections.defaultdict(set)
    for gid, group in groups.items():
        for product in data['products'][gid]:
            product_id = product['productId']
            if product_id in products or str(product.get('groupId', gid)) != gid:
                raise ValueError('Conflicting marketplace product ' + str(product_id))
            products[product_id] = (group, product)
        for price in data['prices'][gid]:
            if price.get('subTypeName'):
                subtypes[price['productId']].add(price['subTypeName'])
    return products, subtypes


def project(catalog, directory, names, aliases, hashes):
    rows = []
    singletons = set()
    for lang, category in [('en', 3), ('ja', 85)]:
        products, subtypes = market_files(directory, category, hashes)
        counts = collections.Counter((group['groupId'], serial(product['number'].split('/')[0]))
                                     for group, product in products.values() if product.get('number'))
        families = collections.defaultdict(set)
        by_title = collections.defaultdict(set)
        for product_id, (release, record) in products.items():
            family = text(re.split(r'\s+(?:-|\(|\[)', record['name'], maxsplit=1)[0])
            number = serial((record.get('number') or '').split('/')[0])
            families[family, number].add(product_id)
            mark = record.get('number') or ''
            title = record['name']
            pattern = 'standard'
            for candidate, (suffix, _) in PATTERNS.items():
                if title.endswith(suffix):
                    pattern, title = candidate, title[:-len(suffix)]
                    break
            if mark and title.endswith(' - ' + mark):
                title = title[:-len(' - ' + mark)]
            by_title[release['groupId'], number, pattern, text(title)].add(product_id)
        for pid, (group, product) in products.items():
            number = serial((product.get('number') or '').split('/')[0])
            family = text(re.split(r'\s+(?:-|\(|\[)', product['name'], maxsplit=1)[0])
            if (number and number not in ('UNNUMBERED', 'N/A') and counts[group['groupId'], number] == 1
                    and len(families[family, number]) == 1 and not families[family, '']
                    and not families[family, 'UNNUMBERED'] and not families[family, 'N/A']):
                singletons.add(pid)
        for release, cards in catalog['releases'].items():
            locale, release_id = release.split('/', 1)
            if locale != lang or release == 'ja/sv2a':
                continue
            for provider_id, (localized, number, choices) in cards.items():
                if not number or not provider_id.endswith('-' + number):
                    continue
                set_id = provider_id[:-len(number)-1]
                if set_id.casefold() != release_id:
                    continue
                expected_names = english_names(localized, lang, names)
                for pattern, (pid, index) in choices.items():
                    if not expected_names or pid not in products or (pattern != 'standard' and pattern not in PATTERNS):
                        continue
                    group, product = products[pid]
                    mark = product.get('number') or ''
                    numerator = mark.split('/', 1)[0]
                    if lang == 'ja' and not re.fullmatch(r'[0-9]+/[0-9]+', mark):
                        continue
                    if serial(numerator) != serial(number) or not release_matches(lang, set_id, group, number, aliases):
                        continue
                    matching = set().union(*(by_title[group['groupId'], serial(number), pattern, title]
                                             for title in expected_names))
                    if matching != {pid}:
                        continue
                    finishes = subtypes[pid]
                    if not finishes or finishes != set(catalog['finishes'][index]) or finishes - SUBTYPES.keys():
                        continue
                    if pattern == 'standard':
                        prints = [{'type': SUBTYPES[subtype]} for subtype in sorted(finishes)]
                    elif finishes in ({'Holofoil'}, {'Reverse Holofoil'}):
                        prints = [{'type': 'reverse', 'foil': PATTERNS[pattern][1]}]
                    else:
                        continue
                    for printing in prints:
                        rows.append({'language': lang, 'setId': set_id, 'localId': number, 'name': localized,
                                     'variant': printing, 'productId': pid, 'marketTitle': product['name'],
                                     **({'officialCount': int(mark.split('/')[1])} if lang == 'ja' else {})})
    # A product seen on distinct catalog cards cannot prove either source identity.
    owners = collections.defaultdict(set)
    for row in rows:
        owners[row['productId']].add((row['language'], row['setId'], row['localId']))
    return [row for row in rows if len(owners[row['productId']]) == 1], singletons


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for key in ['catalog', 'market', 'species', 'release-map', 'jp151-proof', 'output', 'singleton-output']:
        parser.add_argument('--' + key, required=True, type=Path)
    args = parser.parse_args()
    receipt = json.loads(Path(__file__).with_name('localized-inputs.json').read_bytes())
    source = args.catalog.read_bytes()
    catalog = json.loads(gzip.decompress(source) if source.startswith(b'\x1f\x8b') else source)
    projection = {key: catalog[key] for key in ['finishes', 'releases']}
    catalog_bytes = json.dumps(projection, ensure_ascii=False, sort_keys=True, separators=(',', ':')).encode()
    if hashlib.sha256(catalog_bytes).hexdigest() not in (receipt['catalogProjectionSha256'], receipt['inputCatalogProjectionSha256']) or digest(args.species) != receipt['speciesSha256']:
        raise ValueError('Wrong catalog or species snapshot')
    groups = json.loads(args.release_map.read_bytes())
    canonical = json.dumps(groups, ensure_ascii=False, sort_keys=True, separators=(',', ':')).encode()
    if hashlib.sha256(canonical).hexdigest() != receipt['releaseMapCanonicalSha256']:
        raise ValueError('Wrong release map')
    rows, singletons = project(projection, args.market, species_names(args.species), groups, receipt['marketSha256'])
    if digest(args.jp151_proof) != receipt['jp151ProofSha256']:
        raise ValueError('Wrong Japanese 151 release proof')
    supported = {r['productId'] for r in rows}
    with args.jp151_proof.open(encoding='utf8') as source:
        supported.update(json.loads(line)['productId'] for line in source)
    with args.singleton_output.open('x', encoding='utf-8') as dest:
        dest.write(json.dumps(sorted(singletons & supported), separators=(',', ':')) + '\n')
    with args.output.open('x', encoding='utf-8') as dest:
        for row in rows:
            dest.write(json.dumps(row, ensure_ascii=False, separators=(',', ':')) + '\n')
    print(json.dumps(dict(collections.Counter(r['language'] for r in rows))))


if __name__ == '__main__':
    main()
