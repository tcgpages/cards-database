import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "タネボー" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "枝に ぶらさがっていると 木の実に そっくり。 ついばもうとした ポケモンを 驚かせて 喜ぶ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "がまん" },
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンがワザのダメージを受けてきぜつする場合、このポケモンはきぜつせず、残りHPが「10」の状態で場に残る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562619,
				tcgplayer: 603246,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562619 },
		},
	],
	rarity: "Common",
	dexId: [273],
}

export default card
