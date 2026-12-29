import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "シビシラス" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 30,
	types: ["Lightning"],

	description: { ja: "弱い 電気しか だせないので たくさんの シビシラスで 集まり 強力な 電気を 放つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひれカッター" },
			damage: 20,
			cost: ["Lightning"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567535,
				tcgplayer: 602781,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567535,
				tcgplayer: 602781,
			},
		},
	],
	rarity: "Common",
	dexId: [602],
}

export default card
