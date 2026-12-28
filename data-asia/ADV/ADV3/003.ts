import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "ケムッソ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たすけをよぶ" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "いとをはく" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784323,
				tcgplayer: 612975,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784323,
				tcgplayer: 612975,
			},
		},
	],
	rarity: "Common",
	dexId: [265],
}

export default card
