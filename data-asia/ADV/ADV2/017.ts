import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "マリルリ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "マリル" },

	attacks: [
		{
			name: { ja: "あめふらし" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "バブルMAX" },
			damage: "30×",
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784391,
				tcgplayer: 613536,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784391,
				tcgplayer: 613536,
			},
		},
	],
	rarity: "Rare",
	dexId: [184],
}

export default card
