# Localized TCGplayer printing IDs

The card compiler fills missing `variants_detailed[].thirdParty.tcgplayer` from the localized printing catalog. It requires a case-sensitive match on language, source set ID, collector ID, and localized name. The printing key includes type, foil, subtype, size and sorted stamps. Existing source IDs take precedence. Duplicate source printings with the same key are excluded. The compiler leaves card-level IDs under the source card’s control.

For Japanese Pokémon Card 151, the fork documents 516 distinct printings on 210 cards. TCGplayer group 23599 supplies 128 normal, 82 holo, 153 Poké Ball and 153 Master Ball identities. The November 30 catalog lists all 516 products. Its price file confirms the market subtype of 515. The March 1 archive independently confirms Antique Dome Fossil’s Master Ball product, 566848. The [release receipt](jp151-receipt.json) records the source revision, market files and checksums.

## Reproduce Japanese 151

From the fork checkout, install its existing dependencies with `bun install --frozen-lockfile`. Set `inputs` to a directory containing the exact group, product and price files referenced in the receipt, named `85-groups.json`, `85-products.json`, and `85-prices.json`. Copy the referenced PokeAPI translations to `pokemon_species_names.csv`. Extract `2026-03-01/85/23599/prices` from the receipt’s March archive into `prior-prices.json`. For the original release, use the card source tree `3d765d152a6b9747b379e25f81770a54db41e71c` from `tcgpages/cards-database`.

```sh
work=$(mktemp -d)
node scripts/tcgplayer/build-jp151-product-evidence.cjs \
  --fork . --groups "$inputs/85-groups.json" --products "$inputs/85-products.json" \
  --prices "$inputs/85-prices.json" --prior-prices "$inputs/prior-prices.json" \
  --species "$inputs/pokemon_species_names.csv" --output "$work/jp151.jsonl"
bun scripts/compile-tcgplayer-products.ts "$work/products.json" "$work/jp151.jsonl"
bun test scripts/tcgplayer-products.test.ts
```

The generator verifies the current checkout’s intact card files, matches both languages’ species names or source-cited Trainer/Energy names, and checks the complete group for a unique product and printing subtype. Review any change in source scope, input hashes, newly matched or skipped printings before updating the catalog. Normal compilation reads the checked-in JSON.

## English and Japanese release candidates

The broader candidate file joins tcgpages provider identities to original TCGplayer categories 3 and 85. English rows require a matching published release mapping and exact product name. Japanese rows require the marketplace's exact printed set code and an independent species-name translation. The compiler checks the current source language, name, collector ID, declared printing, and Japanese printed denominator. Existing card or variant IDs can veto a candidate. Historical first-edition, stamped, oversized, and other unverified treatments stay outside this join.

Use the inputs pinned in [localized-inputs.json](localized-inputs.json), including the checked-in public card identities and candidate product IDs. This compressed input is limited to entries reproduced in the generated registry. The relative group and price paths match those in the 151 example. The full catalog is reproducible with the following commands after creating `$work/jp151.jsonl` above.

```sh
python3 scripts/tcgplayer/build-localized-product-evidence.py \
  --catalog scripts/tcgplayer/localized-source-identities.json.gz --market "$inputs" \
  --species "$inputs/pokemon_species_names.csv" --release-map "$inputs/pokemon-groups-map.json" \
  --jp151-proof "$work/jp151.jsonl" --output "$work/localized.jsonl" \
  --singleton-output "$work/unique-market-products.json"
bun scripts/compile-tcgplayer-products.ts "$work/all-products.json" "$work/jp151.jsonl" "$work/localized.jsonl"
cmp "$work/all-products.json" server/compiler/data/tcgplayer-products.json
cmp "$work/unique-market-products.json" scripts/tcgplayer/unique-market-products.json
```

After compilation, Linux CI compares the actual generated English and Japanese cards to their declared source printings and reports separate totals for additions, pre-existing IDs, and eligible card-level IDs. The downloadable JSONL contains public catalog identities whose complete declared variants agree on one product and pass the marketplace checks for ambiguous numbers and reprints. Its receipt includes the source commit, PR head and content checksum. From `server/`, reproduce it with `bun ../scripts/tcgplayer/report-compiled-coverage.ts "$work/tcgplayer-scalar-ids.jsonl"`.
