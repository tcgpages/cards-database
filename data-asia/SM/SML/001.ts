import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "キャタピー" },
	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "早く 成長 したいのか 食欲旺盛で １日に １００枚の 葉っぱを 食らう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564695,
				tcgplayer: 596485,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [10],
}

export default card
