import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "シビビール" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "相手に 巻きつき 丸い はん点から 電気を 流して しびれたところを まるかじりする。" },
	stage: "Stage1",
	evolveFrom: { ja: "シビシラス" },

	attacks: [
		{
			name: { ja: "でんじは" },
			damage: 20,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ずつき" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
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
				cardmarket: 567536,
				tcgplayer: 602722,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567536,
				tcgplayer: 602722,
			},
		},
	],
	rarity: "Common",
	dexId: [603],
}

export default card
