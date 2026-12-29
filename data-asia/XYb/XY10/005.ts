import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ツタージャ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "尻尾で 太陽の光を 浴びて 光合成を する。 元気を なくすと 尻尾が たれさがる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちょっとすいとる" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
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
				cardmarket: 562947,
				tcgplayer: 602889,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562947 },
		},
	],
	rarity: "Common",
	dexId: [495],
}

export default card
