import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "リオル" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "波動と 呼ばれる 波を 見て 人や ポケモンの 気持ちを 知る。 危険な 相手には 近付かない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "キック" },
			damage: 20,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598392,
				cardmarket: 470134,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [447],
}

export default card
