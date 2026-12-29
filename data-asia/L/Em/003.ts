import { Card } from "../../../interfaces"
import Set from "../Em"

const card: Card = {
	set: Set,
	name: { ja: "ダンバル" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はんどう" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "のぞむなら、このポケモンをベンチポケモンと入れ替えてよい。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669156,
				tcgplayer: 608724,
			},
		},
	],
	rarity: "None",
	dexId: [374],
}

export default card
