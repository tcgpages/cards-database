import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ギアル" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],

	description: { ja: "２つの 体は 組み合わせが 決まっている。 別の 体とは かみ合わずに 離れてしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みだれかいてん" },
			damage: "10×",
			cost: ["Metal"],
			effect: { ja: "コインを4回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562654,
				tcgplayer: 603229,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562654 },
		},
	],
	rarity: "Common",
	dexId: [599],
}

export default card
