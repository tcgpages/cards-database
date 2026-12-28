import { Card } from "../../../interfaces"
import Set from "../CLK"

const card: Card = {
	set: Set,
	name: { ja: "ラプラス" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れいとうビーム" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "こおりのやいば" },
			cost: ["Water", "Water"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744633,
				tcgplayer: 591882,
			},
		},
	],
	rarity: "None",
	dexId: [131],
}

export default card
