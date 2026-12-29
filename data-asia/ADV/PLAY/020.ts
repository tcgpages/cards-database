import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "_のグラードン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いにしえのひざし" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "いわくだき" },
			damage: "30+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613921,
				cardmarket: 570947,
			},
		},
	],
	rarity: "Promo",
	dexId: [383],
}

export default card
