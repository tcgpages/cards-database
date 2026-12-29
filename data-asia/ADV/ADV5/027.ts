import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "雪雲のポワルン" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しんしん" },
			cost: ["Water"],
		},
		{
			name: { ja: "スノーホワイト" },
			damage: "50+",
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "場に「磁気嵐」があるなら、20ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784025,
				tcgplayer: 612518,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784025 },
		},
	],
	rarity: "Rare",
	dexId: [351],
}

export default card
