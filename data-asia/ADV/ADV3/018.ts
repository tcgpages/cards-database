import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "ヘイガニ" },
	illustrator: "Hisao Nakamura",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "どくバサミ" },
			damage: 10,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手をどくにする。" },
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
				cardmarket: 784338,
				tcgplayer: 612971,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784338,
				tcgplayer: 612971,
			},
		},
	],
	rarity: "Common",
	dexId: [341],
}

export default card
