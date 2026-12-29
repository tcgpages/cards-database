import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ブーバー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "からだの ひょうめんには たいようと おなじような ほのおの ゆらめきが はっせい している。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふんか" },
			damage: "20×",
			cost: ["Fire"],
			effect: { ja: "おたがいの山札を上からそれぞれ1枚ずつトラッシュし、その中のエネルギーの枚数×20ダメージ。" },
		},
		{
			name: { ja: "かえん" },
			damage: 30,
			cost: ["Fire", "Colorless", "Colorless"],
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
				cardmarket: 668797,
				tcgplayer: 608389,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668797 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668797,
				tcgplayer: 608470,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668797 },
		},
	],
	rarity: "Uncommon",
	dexId: [126],
}

export default card
