import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "ミニリュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エネドロー" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ドラゴンバインド" },
			damage: 10,
			cost: ["Lightning", "Water"],
			effect: { ja: "コインを1回投げ、「おもて」なら、相手を「マヒ」状態にする。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613963,
				cardmarket: 571146,
			},
		},
	],
	rarity: "Promo",
	dexId: [147],
}

export default card
