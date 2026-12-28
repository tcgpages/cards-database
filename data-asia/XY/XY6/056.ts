import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "スバメ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "寒い 季節は 苦手。 暖かい 土地を 探し １日 ３００キロの 距離を 飛んで 移動する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "にどつつき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563665,
				tcgplayer: 603872,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563665,
				tcgplayer: 603872,
			},
		},
	],
	rarity: "Common",
	dexId: [276],
}

export default card
