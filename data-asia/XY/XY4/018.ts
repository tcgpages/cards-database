import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ケイコウオ" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "体の 横側にある ラインは 太陽の光を ためておける。 夜になると 鮮やかに 輝く。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563976,
				tcgplayer: 603563,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563976 },
		},
	],
	rarity: "Common",
	dexId: [456],
}

export default card
