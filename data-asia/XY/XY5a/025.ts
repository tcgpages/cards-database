import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ニドラン♀" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "小柄で とても おとなしい。 襲われると 小さな 毒針を 使って 戦い 身を 守る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563859,
				tcgplayer: 603685,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563859,
				tcgplayer: 603685,
			},
		},
	],
	rarity: "Common",
	dexId: [29],
}

export default card
