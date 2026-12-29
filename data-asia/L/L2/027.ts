import { Card } from "../../../interfaces"
import Set from "../L2"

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
			name: { ja: "DARK［ダーク］" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。自分の山札の悪エネルギーを1枚、相手に見せてから、手札に加える。そして山札を切る。" },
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
				cardmarket: 669027,
				tcgplayer: 608821,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669027 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669027 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669027 },
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
