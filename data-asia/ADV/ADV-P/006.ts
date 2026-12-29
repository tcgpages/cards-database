import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "ラティアス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちょうねんりき" },
			damage: 10,
			cost: ["Psychic"],
		},
		{
			name: { ja: "やきこがす" },
			damage: 20,
			cost: ["Fire", "Water"],
			effect: { ja: "コインを1回投げオモテなら、相手をやけどにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613614,
				cardmarket: 570993,
			},
		},
	],
	rarity: "Promo",
	dexId: [380],
}

export default card
