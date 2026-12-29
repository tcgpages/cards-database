import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ヒトデマン" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "海辺に 多く 現れ 夜になると 中心が 赤く 点滅する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とびかかる" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563765,
				tcgplayer: 603789,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563765,
				tcgplayer: 603789,
			},
		},
	],
	rarity: "Common",
	dexId: [120],
}

export default card
