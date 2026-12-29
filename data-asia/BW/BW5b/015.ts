import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ラクライ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "体毛に ためた 電気を 使い 筋肉を 刺激することで 瞬発力を 高める。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Lightning"],
		},
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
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
				cardmarket: 569089,
				tcgplayer: 601493,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569089,
				tcgplayer: 601493,
			},
		},
	],
	rarity: "Common",
	dexId: [309],
}

export default card
