import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "ミュウex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "ex",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "オールマイティー" },
			effect: {
				ja: "このポケモンは、おたがいのポケモン全員の持っているワザを、このポケモンのワザとして使うことができる（そのワザに必要なエネルギーが、このポケモンについていないなら、使うことはできない）。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "パワームーブ" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分の山札からエネルギーを1枚選び出し、自分につける。その後、その山札を切る。その場合、のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594632 },
		},
	],
	rarity: "Classic Collection",
	dexId: [151],
}

export default card
