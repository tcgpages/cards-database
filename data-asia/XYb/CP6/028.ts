import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ヒトデマン" },
	illustrator: "Keiji Kinebuchi",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "海辺に 多く あらわれ 夜になると 中心が 赤く 点滅する。" },
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "クイックアタック" },
			damage: "10+",
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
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
				cardmarket: 562484,
				tcgplayer: 606162,
			},
		},
	],
	rarity: "Common",
	dexId: [120],
}

export default card
