import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "クマシュン" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "いつも 鼻水を 垂らしている。 鼻水を すすって 技を 出す。 鼻水が 技の 素 なのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みだれひっかき" },
			damage: "10×",
			cost: ["Water"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージ。" },
		},
		{
			name: { ja: "こおりのいぶき" },
			damage: 40,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564076,
				tcgplayer: 603453,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564076 },
		},
	],
	rarity: "Common",
	dexId: [613],
}

export default card
