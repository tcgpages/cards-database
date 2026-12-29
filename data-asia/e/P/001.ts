import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "カクレオン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しっぽでまきつく" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げ、「おもて」なら、相手を「マヒ」状態にする。" },
		},
		{
			name: { ja: "のびるベロ" },
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613711,
				cardmarket: 571182,
			},
		},
	],
	rarity: "Promo",
	dexId: [352],
}

export default card
