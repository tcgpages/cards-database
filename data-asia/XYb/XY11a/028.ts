import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ノズパス" },
	illustrator: "You Iribi",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "磁石の 鼻は いつも 北を 向いている。 旅人は ノズパスを 見て 方角を 確かめる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんじは" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ころがりタックル" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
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
				cardmarket: 562646,
				tcgplayer: 603235,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562646 },
		},
	],
	rarity: "Common",
	dexId: [299],
}

export default card
