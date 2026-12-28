import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "イトマル" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "獲物が 近くを 通りかかるまで 自分の 巣で 何日も 同じ 格好で じっと 待ち続ける。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いとをはく" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563517,
				tcgplayer: 603978,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563517,
				tcgplayer: 603978,
			},
		},
	],
	rarity: "Common",
	dexId: [167],
}

export default card
