import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "雨水のポワルン" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぽたぽた" },
			cost: ["Water"],
		},
		{
			name: { ja: "レイニーブルー" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "場に「低気圧」があるなら、相手をこんらんにする。" },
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
				cardmarket: 784023,
				tcgplayer: 612517,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784023,
				tcgplayer: 612517,
			},
		},
	],
	rarity: "Rare",
	dexId: [351],
}

export default card
