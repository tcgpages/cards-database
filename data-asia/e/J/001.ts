import { Card } from "../../../interfaces"
import Set from "../J"

const card: Card = {
	set: Set,
	name: { ja: "時を超えたセレビィ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふっかつのひかり" },
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613696,
				cardmarket: 571051,
			},
			size: "jumbo",
		},
	],
	rarity: "Promo",
	dexId: [251],
}

export default card
