import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんきしっぽ" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げ、「おもて」なら、相手を「マヒ」状態にする。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613722,
				cardmarket: 571207,
			},
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
