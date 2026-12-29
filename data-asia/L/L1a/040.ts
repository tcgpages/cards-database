import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "アンノーン" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "すがたかたちが むかしの せきばんに しるされた もじに にており かんけいあるのではと ウワサされる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "RETURN［リターン］" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。自分のポケモン1匹についているすべてのエネルギーを、手札にもどす。" },
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: 10,
			cost: ["Psychic"],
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
				cardmarket: 669954,
				tcgplayer: 608043,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669954 },
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
