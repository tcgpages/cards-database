import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "ヤドラン" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ヤドン" },

	attacks: [
		{
			name: { ja: "さいみんはどう" },
			damage: 30,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げ、「おもて」なら、相手を「ねむり」状態にする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613952,
				cardmarket: 571135,
			},
		},
	],
	rarity: "Promo",
	dexId: [80],
}

export default card
