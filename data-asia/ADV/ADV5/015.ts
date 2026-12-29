import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "トロピウス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いやしのみ" },
			cost: ["Grass"],
		},
		{
			name: { ja: "かぜおこし" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 783923 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 783923,
				tcgplayer: 612529,
			},
		},
	],
	rarity: "Rare",
	dexId: [357],
}

export default card
