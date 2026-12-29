import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ノズパス" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "磁石の 鼻は いつも 北を 向いている。 旅人は ノズパスを 見て 方角を 確かめる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かたまる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-40」される。" },
		},
		{
			name: { ja: "ぶつかる" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563867,
				tcgplayer: 603688,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563867,
				tcgplayer: 603688,
			},
		},
	],
	rarity: "Common",
	dexId: [299],
}

export default card
