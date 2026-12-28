import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "ニャースM" },
	illustrator: "2009 Pikachu Project",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",
	level: 38,

	attacks: [
		{
			name: { ja: "ふくろだたき" },
			damage: "10×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の場のポケモンの数ぶんコインを投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 613757 },
		},
	],
	rarity: "None",
	dexId: [52],
	suffix: "SP",
}

export default card
