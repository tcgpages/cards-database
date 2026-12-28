
import { Card, SupportedLanguages, variant_detailed } from "../../../interfaces";
import type { EnglishCard, EnglishPrinting } from "../../../meta/english";
import translate from "./translationUtil";

// Adding new keys to this array will break existing identifiers, so be cautious when modifying it. Only include keys that are essential for identifying a variant uniquely.
const includeKeys: Array<keyof variant_detailed> = ['type', 'subtype', 'size', 'stamp', 'foil'];

export function variantsForLanguage(variants: Card['variants'], lang: SupportedLanguages): Card['variants'] {
	if (!Array.isArray(variants) || variants.length === 0) return variants

	const available = variants.filter(variant => !variant.languages || variant.languages.includes(lang))
	// A card with no recorded finish in this language uses the existing unspecified-variant fallback.
	return available.length ? available : undefined
}

export type Printing = variant_detailed | EnglishPrinting

export function printingsForLanguage(card: EnglishCard, lang: SupportedLanguages) {
	const variants = variantsForLanguage(card.variants, lang)
	const flags = Array.isArray(variants) ? null : variants ?? {}
	const detailed: Printing[] = Array.isArray(variants) ? variants : []
	const extras = lang === 'en' ? card.englishPrintings : undefined
	return { flags, detailed: extras?.length ? [...detailed, ...extras] : detailed }
}

export function variantToIdentifier(variant: Printing): string {
	const enVariant = formatVariant(variant,"en" as SupportedLanguages);

	const str = Object.entries(enVariant)
		.filter(([key, value]) => includeKeys.includes(key as keyof variant_detailed) && value != null)
		.sort(([keyA], [keyB]) => keyA.localeCompare(keyB))
		.map(([, value]) => {
			if (Array.isArray(value)) {
				return value.slice().sort().join('');
			}
			return String(value);
		})
		.join('|');

	let hash = 0n;
	for (let i = 0; i < str.length; i++) {
		hash = (hash * 31n) + BigInt(str.charCodeAt(i));
	}

	const absHash = hash < 0n ? -hash : hash;
	return absHash.toString(36);
}

export function formatVariant(variant: Printing, lang: SupportedLanguages): object {
	return {
		type: translate('variantType', variant.type, lang) as any,
		subtype: translate('variantSubtype', variant.subtype, lang) as any,
		size: variant.size && variant.size !== 'standard'
			? translate('variantSize', variant.size, lang) as any
			: translate('variantSize', "standard", lang) as any,
		stamp: variant.stamp
			? variant.stamp.map((stamp) => translate('variantStamp', stamp, lang))
			: undefined,
		foil: variant.foil ? translate('variantFoil', variant.foil, lang) : undefined,
		thirdParty: variant.thirdParty
	};
}
