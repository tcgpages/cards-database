import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ヤルキモノ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "しんぞうが 10ばいの テンポで こどう しているため ひとときも じっとしていられない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナマケロ" },
	level: 24,

	attacks: [
		{
			name: { ja: "めざめのパンチ" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "この番に、自分がねむりの「ナマケロ」から進化していたなら、このワザのダメージは「60」になる。" },
		},
		{
			name: { ja: "みだれひっかき" },
			damage: "30×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699089,
				tcgplayer: 605882,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699089,
				tcgplayer: 605882,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [288],
}

export default card
