import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "太陽のポワルン" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぽかぽか" },
			cost: ["Fire"],
		},
		{
			name: { ja: "サンバーン" },
			damage: 40,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "場に「高気圧」があるなら、相手をやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 783927,
				tcgplayer: 612519,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 783927 },
		},
	],
	rarity: "Rare",
	dexId: [351],
}

export default card
