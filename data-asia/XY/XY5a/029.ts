import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "サイホーン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "４本の 脚は 短くて うまく 曲がれない。 ただひたすらに 突進するだけだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とっしん" },
			damage: 40,
			cost: ["Fighting", "Fighting"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563863,
				tcgplayer: 603695,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563863,
				tcgplayer: 603695,
			},
		},
	],
	rarity: "Common",
	dexId: [111],
}

export default card
