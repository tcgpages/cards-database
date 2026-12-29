import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "シザリガー" },
	illustrator: "Hisao Nakamura",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ヘイガニ" },

	attacks: [
		{
			name: { ja: "ハサミギロチン" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784339,
				tcgplayer: 612981,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784339 },
		},
	],
	rarity: "Holo Rare",
	dexId: [342],
}

export default card
