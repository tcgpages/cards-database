import { Card } from "../../../interfaces"
import Set from "../BKZ"

const card: Card = {
	set: Set,
	name: { ja: "イーブイ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "遺伝子が 不規則なため 様々な 理由に よって すぐに 姿かたちが 変わってしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "けとばす" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "しっぽではたく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604710,
				cardmarket: 569372,
			},
		},
	],
	rarity: "None",
	dexId: [133],
}

export default card
