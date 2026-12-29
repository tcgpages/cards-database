import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ヒトデマン" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "海辺に 多く 現れ 夜になると 中心が 赤く 点滅する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れんぞくスピン" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×10ダメージ。" },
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
				cardmarket: 563398,
				tcgplayer: 604122,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563398 },
		},
	],
	rarity: "Common",
	dexId: [120],
}

export default card
