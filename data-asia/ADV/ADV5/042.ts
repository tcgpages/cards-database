import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "チョンチー" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "スパーク" },
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ10ダメージ。" },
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
				cardmarket: 784047,
				tcgplayer: 612479,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784047,
				tcgplayer: 612479,
			},
		},
	],
	rarity: "Common",
	dexId: [170],
}

export default card
