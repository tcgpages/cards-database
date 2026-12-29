import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "サンダース" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げ、「おもて」なら、20ダメージを追加する。" },
		},
		{
			name: { ja: "らくらい" },
			damage: 50,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613950,
				cardmarket: 571133,
			},
		},
	],
	rarity: "Promo",
	dexId: [135],
}

export default card
