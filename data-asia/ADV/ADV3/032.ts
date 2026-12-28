import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "イシツブテ" },
	illustrator: "Hisao Nakamura",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なぐる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "なげつける" },
			cost: ["Fighting"],
			effect: { ja: "相手のベンチポケモン1匹に、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784352,
				tcgplayer: 612967,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784352,
				tcgplayer: 612967,
			},
		},
	],
	rarity: "Common",
	dexId: [74],
}

export default card
