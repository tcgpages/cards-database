import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ミュウ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "あらゆる 技を 使うため ポケモンの 先祖と 考える 学者が たくさん いる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "サイコショット" },
			damage: 50,
			cost: ["Psychic", "Psychic"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564720,
				tcgplayer: 596505,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [151],
}

export default card
