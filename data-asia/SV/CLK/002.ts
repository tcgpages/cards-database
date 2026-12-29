import { Card } from "../../../interfaces"
import Set from "../CLK"

const card: Card = {
	set: Set,
	name: { ja: "カメール" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ゼニガメ" },

	attacks: [
		{
			name: { ja: "からにこもる" },
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "かみつく" },
			damage: 40,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744627,
				tcgplayer: 591876,
			},
		},
	],
	rarity: "None",
	dexId: [8],
}

export default card
