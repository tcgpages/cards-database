import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ヒメグマ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "甘い ミツを 手のひらに 染み込ませて いつも なめている。 ヒメグマによって 味が 違う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みだれひっかき" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567574,
				tcgplayer: 602777,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567574,
				tcgplayer: 602777,
			},
		},
	],
	rarity: "Common",
	dexId: [216],
}

export default card
