import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "イーブイ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "遺伝子が 不規則なため 様々な 理由に よって すぐに 姿かたちが 変わってしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふいをつく" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569291,
				tcgplayer: 601377,
			},
		},
	],
	rarity: "Common",
	dexId: [133],
}

export default card
