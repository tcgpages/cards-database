import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ラティオス" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "高い 知能を 持ち 人間の 言葉を 理解する。 争いを 嫌う 優しい ポケモンだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "マッハひこう" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
		{
			name: { ja: "サイコバーン" },
			damage: 70,
			cost: ["Psychic", "Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602078,
				cardmarket: 553578,
			},
		},
	],
	rarity: "Promo",
	dexId: [381],
}

export default card
