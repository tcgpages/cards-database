import { Card } from "../../../interfaces"
import Set from "../SP1"

const card: Card = {
	set: Set,
	name: { ja: "ガラル ニャイキング" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: { ja: "頭の 体毛が 硬質化して 鉄の ヘルメットのように なった。 とても 好戦的な 性質。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガラル ニャース" },

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 50,
			cost: ["Metal", "Colorless"],
		},
		{
			name: { ja: "ネイルダガー" },
			damage: "80×",
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 524765,
				tcgplayer: 595446,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [863],
}

export default card
