import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ヒヤップ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "頭の ふさに ためた 水は 栄養 たっぷり。 植物に かけると 大きく 育つのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みだれひっかき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563334,
				tcgplayer: 604032,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563334 },
		},
	],
	rarity: "Common",
	dexId: [515],
}

export default card
