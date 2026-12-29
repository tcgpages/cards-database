import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ケンタロス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "えものに ねらいを さだめると いっちょくせんに とっしんする。 あらっぽい せいかくで ゆうめい。" },
	stage: "Basic",
	level: 26,

	attacks: [
		{
			name: { ja: "むれでとっしん" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の場の「ケンタロス」の数ぶんコインを投げ、オモテ×20ダメージ。" },
		},
		{
			name: { ja: "あばれる" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。ウラなら、自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698499,
				tcgplayer: 606932,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698499,
				tcgplayer: 606932,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [128],
}

export default card
