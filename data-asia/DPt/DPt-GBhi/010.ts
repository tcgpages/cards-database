import { Card } from "../../../interfaces"
import Set from "../DPt-GBhi"

const card: Card = {
	set: Set,
	name: { ja: "ヒポポタス" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "はなの あなを ぴたりと とじてから すなのなかを あるくように すすむ。 １０ぴきていどの むれで くらす。" },
	stage: "Basic",
	level: 29,

	attacks: [
		{
			name: { ja: "にどずつき" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×10ダメージ。" },
		},
		{
			name: { ja: "マッドショット" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678468,
				tcgplayer: 608965,
			},
		},
	],
	rarity: "None",
	dexId: [449],
}

export default card
