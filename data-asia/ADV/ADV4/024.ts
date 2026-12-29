import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "オムスター" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "オムナイト" },

	attacks: [
		{
			name: { ja: "ひきもどす" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ハイドロキャノン" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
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
				cardmarket: 784226,
				tcgplayer: 612836,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784226,
				tcgplayer: 612836,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [139],
}

export default card
