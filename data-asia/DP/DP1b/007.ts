import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "タネボー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "えだに ぶらさがっていると きのみに そっくり。ついばもうとした ポケモンを おどろかせて よろこぶ。" },
	stage: "Basic",
	level: 9,

	attacks: [
		{
			name: { ja: "がまん" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、ワザによるダメージで自分の残りHPがなくなった場合、自分はきぜつせず、残りHPが「10」になる。" },
		},
		{
			name: { ja: "ころがる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Common",
	dexId: [273],
}

export default card
