import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "ラティオス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちょうねんりき" },
			damage: 10,
			cost: ["Psychic"],
		},
		{
			name: { ja: "フリーズドライ" },
			damage: 30,
			cost: ["Water", "Psychic", "Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613615,
				cardmarket: 570994,
			},
		},
	],
	rarity: "Promo",
	dexId: [381],
}

export default card
