import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "サンドパン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "サンド" },

	attacks: [
		{
			name: { ja: "すなのうず" },
			cost: ["Fighting", "Colorless"],
		},
		{
			name: { ja: "じしん" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784408,
				tcgplayer: 613571,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784408,
				tcgplayer: 613571,
			},
		},
	],
	rarity: "Rare",
	dexId: [28],
}

export default card
