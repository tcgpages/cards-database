import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "モンジャラ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "動くものに ツルを 絡める。 ツルは 微妙に 揺れているので 絡みつかれると くすぐったい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すいとる" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "つるのムチ" },
			damage: 30,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563835,
				tcgplayer: 603707,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563835,
				tcgplayer: 603707,
			},
		},
	],
	rarity: "Common",
	dexId: [114],
}

export default card
