import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ギアル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "２つの 体は 組み合わせが 決まっている。 別の 体とは かみ合わずに 離れてしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しめつける" },
			damage: 10,
			cost: ["Metal"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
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
				cardmarket: 570028,
				tcgplayer: 600809,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570028,
				tcgplayer: 600809,
			},
		},
	],
	rarity: "Common",
	dexId: [599],
}

export default card
