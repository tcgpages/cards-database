import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "クラブ" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "危険が 迫ると 口から 吐き出す 泡で 全身を 包んで 体を 大きく みせようとする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はさむ" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "クラブハンマー" },
			damage: 50,
			cost: ["Water", "Water", "Water"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563971,
				tcgplayer: 603592,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563971 },
		},
	],
	rarity: "Common",
	dexId: [98],
}

export default card
