import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "コイル" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんじスパーク" },
			cost: ["Lightning"],
			effect: { ja: "相手のポケモン1匹に、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784341,
				tcgplayer: 612963,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784341,
				tcgplayer: 612963,
			},
		},
	],
	rarity: "Common",
	dexId: [81],
}

export default card
