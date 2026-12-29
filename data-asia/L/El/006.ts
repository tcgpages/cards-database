import { Card } from "../../../interfaces"
import Set from "../El"

const card: Card = {
	set: Set,
	name: { ja: "コータス" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "あついはないき" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。コインを1回投げオモテなら、相手のバトルポケモンをやけどにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "ほのお" },
			damage: 30,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669144,
				tcgplayer: 608701,
			},
		},
	],
	rarity: "None",
	dexId: [324],
}

export default card
