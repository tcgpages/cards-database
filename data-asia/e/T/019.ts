import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "ヨーギラス" },
	illustrator: "Hisao Nakamura",
	category: "Pokemon",
	hp: 40,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すなかけ" },
			damage: 10,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613947,
				cardmarket: 571149,
			},
		},
	],
	rarity: "Promo",
	dexId: [246],
}

export default card
