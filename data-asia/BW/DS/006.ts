import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "タツベイ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 50,
	types: ["Dragon"],

	description: { ja: "大空を 飛ぶことを 夢見て 毎日 飛ぶ 練習のために ガケから 飛び降りている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ドラゴンクロー" },
			damage: 20,
			cost: ["Fire", "Water"],
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569193,
				tcgplayer: 602829,
			},
		},
	],
	rarity: "None",
	dexId: [371],
}

export default card
