import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "ヤドン" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ぐうたらずつき" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分を「ねむり」状態にする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613951,
				cardmarket: 571134,
			},
		},
	],
	rarity: "Promo",
	dexId: [79],
}

export default card
