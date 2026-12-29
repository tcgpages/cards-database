import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "バネブー" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "シッポで とびはねて しんぞうを うごかしている。 パールルの つくった しんじゅを あたまに のせている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スリープパール" },
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをねむりにする。このポケモンをベンチポケモンと入れ替える。" },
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
				cardmarket: 668823,
				tcgplayer: 608414,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668823 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668823,
				tcgplayer: 608495,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668823 },
		},
	],
	rarity: "Common",
	dexId: [325],
}

export default card
