import { Card } from "../../../interfaces"
import Set from "../MMB-S"

const card: Card = {
	set: Set,
	name: { ja: "カイオーガEX" },
	illustrator: "Ryota Murayama",
	category: "Pokemon",
	hp: 180,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "みずのはどう" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "きょだいなうず" },
			damage: 140,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーを2個選び、手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792319,
				tcgplayer: 606475,
			},
		},
	],
	rarity: "None",
	dexId: [382],
}

export default card
