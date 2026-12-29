import type { Card, variant_detailed } from "../../../interfaces"
import Set from "../M-P"

// Use the upstream stamp until this fork takes the updated VariantStamps union.
type WorldsPrinting = Omit<variant_detailed, "stamp"> & { stamp: ["worlds-2026"] }

const card: Omit<Card, "variants"> & { variants: [WorldsPrinting] } = {
	set: Set,
	name: { ja: "パラダイスリゾート" },
	illustrator: "Naoki Saito",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの「コダック」全員のにげるためのエネルギーは、それぞれ1個ぶん少なくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["worlds-2026"],
		},
	],
	regulationMark: "J",
	rarity: "Promo",
}

export default card
