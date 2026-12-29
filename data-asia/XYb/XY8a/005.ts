import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ハリマロン" },
	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "頭と 背中を 硬い 樹木の 殻で 覆われているため トラックが ぶつかってきても 平気なのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つまみぐい" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "タネばくだん" },
			damage: 30,
			cost: ["Grass", "Colorless", "Colorless"],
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
				cardmarket: 563323,
				tcgplayer: 604001,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563323 },
		},
	],
	rarity: "Common",
	dexId: [650],
}

export default card
