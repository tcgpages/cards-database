import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "レディバ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "寒くなると あちこちから レディバが たくさん 集まって 寄り添いあい 温め合う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かいてんアタック" },
			damage: 30,
			cost: ["Grass", "Grass"],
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
				cardmarket: 564431,
				tcgplayer: 603177,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564431,
				tcgplayer: 603177,
			},
		},
	],
	rarity: "Common",
	dexId: [165],
}

export default card
