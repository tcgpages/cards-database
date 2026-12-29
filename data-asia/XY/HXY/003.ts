import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "ハリマロン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "普段 やわらかい 頭の トゲは 力を こめると 鋭く とがり 岩をも つらぬくほど 硬くなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つるのムチ" },
			damage: 10,
			cost: ["Grass"],
		},
		{
			name: { ja: "タネばくだん" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564556,
				tcgplayer: 606187,
			},
		},
		{ type: "holo" },
	],
	rarity: "None",
	dexId: [650],
}

export default card
