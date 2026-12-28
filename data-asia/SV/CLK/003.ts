import { Card } from "../../../interfaces"
import Set from "../CLK"

const card: Card = {
	set: Set,
	name: { ja: "カメックス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "カメール" },

	attacks: [
		{
			name: { ja: "ハイドロポンプ" },
			damage: "40+",
			cost: ["Water", "Water", "Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744628,
				tcgplayer: 591877,
			},
		},
	],
	rarity: "None",
	dexId: [9],
}

export default card
