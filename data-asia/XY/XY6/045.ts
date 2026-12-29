import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "タツベイ" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 60,
	types: ["Dragon"],

	description: { ja: "大空を 飛ぶことを 夢見て 毎日 飛ぶ 練習のために 崖から 飛び降りている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "にらみつける" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "とびまね" },
			damage: 30,
			cost: ["Fire", "Water"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563654,
				tcgplayer: 603810,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563654,
				tcgplayer: 603810,
			},
		},
	],
	rarity: "Common",
	dexId: [371],
}

export default card
