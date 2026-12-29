import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "スリープ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "眠らせては 夢を 食べるが 悪い 夢ばかり 食べてると お腹を 壊すことが あるらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いやなあんじ" },
			cost: ["Psychic"],
			effect: { ja: "次の相手の番、相手が投げるコインは、すべてウラとしてあつかう。" },
		},
		{
			name: { ja: "サイコショット" },
			damage: 20,
			cost: ["Psychic", "Psychic"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564088,
				tcgplayer: 603458,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564088 },
		},
	],
	rarity: "Common",
	dexId: [96],
}

export default card
