import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "マクノシタ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "大木に 何度も 体当たりして 強靭な 体と くじけない 心を 鍛え上げるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "パンチ" },
			damage: 10,
			cost: ["Fighting"],
		},
		{
			name: { ja: "かいりき" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564104,
				tcgplayer: 603503,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564104 },
		},
	],
	rarity: "Common",
	dexId: [296],
}

export default card
