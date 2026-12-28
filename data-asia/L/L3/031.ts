import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ニドラン♀" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "たたかいは あまり このまないが いざと いうときは ツノのどくで あいてを くるしめる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまさがし" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を上から5枚見て、その中のポケモンを1枚、相手に見せてから、手札に加える。残りのカードは山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "にどげり" },
			damage: "20×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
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
				cardmarket: 668816,
				tcgplayer: 608407,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668816 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668816 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668816 },
		},
	],
	rarity: "Common",
	dexId: [29],
}

export default card
