import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "ワカシャモ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "アチャモ" },

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加する。" },
		},
		{
			name: { ja: "かえん" },
			damage: 40,
			cost: ["Fire", "Colorless", "Colorless"],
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
				cardmarket: 784219,
				tcgplayer: 612858,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784219,
				tcgplayer: 612858,
			},
		},
	],
	rarity: "Rare",
	dexId: [256],
}

export default card
