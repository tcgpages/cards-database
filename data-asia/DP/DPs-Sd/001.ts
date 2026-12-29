import { Card } from "../../../interfaces"
import Set from "../DPs-Sd"

const card: Card = {
	set: Set,
	name: { ja: "コイル" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: [],
		},
		{
			name: { ja: "でんじスパーク" },
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690532,
				tcgplayer: 609069,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690532,
				tcgplayer: 609069,
			},
		},
	],
	rarity: "None",
	dexId: [81],
}

export default card
