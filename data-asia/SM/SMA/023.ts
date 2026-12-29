import { Card } from "../../../interfaces"
import Set from "../SMA"

const card: Card = {
	set: Set,
	name: { ja: "マクノシタ" },
	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "元々は 他の 地方から 連れてこられたが 今は アローラの マクノシタの ほうが 有名。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふいをつく" },
			damage: 20,
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
		{
			name: { ja: "かいりき" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 565175,
				tcgplayer: 597580,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [296],
}

export default card
