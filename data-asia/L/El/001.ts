import { Card } from "../../../interfaces"
import Set from "../El"

const card: Card = {
	set: Set,
	name: { ja: "ロゼリア" },
	illustrator: "Takashi Yamaguchi",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はなびらのまい" },
			damage: "20×",
			cost: ["Grass"],
			effect: { ja: "コインを3回投げ、オモテ×20ダメージ。このポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669139,
				tcgplayer: 608696,
			},
		},
	],
	rarity: "None",
	dexId: [315],
}

export default card
