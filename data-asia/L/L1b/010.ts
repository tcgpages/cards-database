import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "レディバ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "さむくなると あちこちから レディバが たくさん あつまって よりそいあい あたためあう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Grass"],
		},
		{
			name: { ja: "れんぞくパンチ" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670003,
				tcgplayer: 608245,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670003,
				tcgplayer: 608316,
			},
		},
	],
	rarity: "Common",
	dexId: [165],
}

export default card
