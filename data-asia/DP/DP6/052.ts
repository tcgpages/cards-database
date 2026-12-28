import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "カイリキーLV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "カイリキー" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ノーガード" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、このポケモンの、バトルポケモンに与えるワザのダメージと、相手のポケモンから受けるワザのダメージは、すべて「+60」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ざんしん" },
			damage: 20,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、ワザのダメージで自分の残りHPがなくなったなら、コインを1回投げる。オモテなら、自分はきぜつせず、残りHPが「10」になる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+40" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 690611 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690611,
				tcgplayer: 608174,
			},
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [68],
}

export default card
