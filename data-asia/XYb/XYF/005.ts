import { Card } from "../../../interfaces"
import Set from "../XYF"

const card: Card = {
	set: Set,
	name: { ja: "ヒトデマン" },
	illustrator: "Hiroki Asanuma",
	category: "Pokemon",
	hp: 40,
	types: ["Water"],

	description: { ja: "海辺に 多く 現れ 夜になると 中心が 赤く 点滅する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひらてうち" },
			damage: 20,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563241,
				tcgplayer: 605372,
			},
		},
	],
	rarity: "None",
	dexId: [120],
}

export default card
