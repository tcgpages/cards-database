import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ミュウ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ネオサイコウェーブ" },
			cost: ["Psychic", "Colorless"],
		},
		{
			name: { ja: "(隠しワザ)みちのはどう" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手を、なんらかの「特殊状態」にする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613716,
				cardmarket: 571223,
			},
		},
	],
	rarity: "Promo",
	dexId: [151],
}

export default card
