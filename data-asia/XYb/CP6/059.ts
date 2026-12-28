import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "イワーク" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "普段は 土の中に 住んでいる。 地中を 時速 ８０キロで 堀りながら エサを さがす。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "かたくなる" },
			cost: ["Fighting"],
			effect: { ja: "次の相手の番、このポケモンは「60」以下のワザのダメージを受けない。" },
		},
		{
			name: { ja: "いわおとし" },
			damage: 40,
			cost: ["Fighting", "Fighting"],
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
				cardmarket: 562515,
				tcgplayer: 606138,
			},
		},
	],
	rarity: "Common",
	dexId: [95],
}

export default card
