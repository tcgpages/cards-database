import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ポポッコ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "気温が 高くなると 花開く。 空に 浮かんで 日差しを いっぱい 浴びようとする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ハネッコ" },

	attacks: [
		{
			name: { ja: "たねマシンガン" },
			damage: "10×",
			cost: ["Grass"],
			effect: { ja: "コインを4回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569076,
				tcgplayer: 601508,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569076,
				tcgplayer: 601508,
			},
		},
	],
	rarity: "Common",
	dexId: [188],
}

export default card
