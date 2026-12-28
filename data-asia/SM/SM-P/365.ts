import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アーマードミュウツー" },
	illustrator: "2019 Pikachu Project",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "この世に 存在する 意義を求め 暴走する ミュウツーが サカキに 力の 制御を 諭され 拘束された。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "サイコレイド" },
			damage: 130,
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598442,
				cardmarket: 471459,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [150],
}

export default card
