import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "タッツー" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 40,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しかえし" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のダメージカウンター×10ダメージ。" },
		},
		{
			name: { ja: "えんまく" },
			damage: 10,
			cost: ["Water"],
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
				cardmarket: 784331,
				tcgplayer: 613012,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784331,
				tcgplayer: 613012,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [116],
}

export default card
