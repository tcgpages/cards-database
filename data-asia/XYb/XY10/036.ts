import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "サナギラス" },
	illustrator: "match",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "岩盤のような 硬い 殻に 覆われているが 力は 強く 暴れると 山も 崩れてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヨーギラス" },

	attacks: [
		{
			name: { ja: "あばれる" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。ウラなら、このポケモンにも20ダメージ。" },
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
				cardmarket: 562978,
				tcgplayer: 602920,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562978,
				tcgplayer: 602920,
			},
		},
	],
	rarity: "Common",
	dexId: [247],
}

export default card
