import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ニョロゾ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "おなかの うずまきは びみょうに うねっているので みつめていると だんだん ねむくなってしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニョロモ" },
	level: 28,

	attacks: [
		{
			name: { ja: "なぐる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "バブルこうせん" },
			damage: 40,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698466,
				tcgplayer: 606921,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698466,
				tcgplayer: 606921,
			},
		},
	],
	rarity: "Common",
	dexId: [61],
}

export default card
