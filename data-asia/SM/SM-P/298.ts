import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "パラス" },
	illustrator: "OOYAMA",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "湿気が 足りないのか 栄養が 足りないのか アローラの パラスの キノコは 育ちが いまいち。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "きりさく" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598375,
				cardmarket: 470049,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [46],
}

export default card
