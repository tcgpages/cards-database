import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "イワーク" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しめつける" },
			damage: 10,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "いかり" },
			damage: "10+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784251,
				tcgplayer: 612832,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784251,
				tcgplayer: 612832,
			},
		},
	],
	rarity: "Common",
	dexId: [95],
}

export default card
