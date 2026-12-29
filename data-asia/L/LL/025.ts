import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "リオル" },
	illustrator: "Takashi Yamaguchi",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ずっこけ" },
			damage: 20,
			cost: ["Fighting"],
			effect: { ja: "次の自分の番、このポケモンはワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668959,
				tcgplayer: 608644,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [447],
}

export default card
