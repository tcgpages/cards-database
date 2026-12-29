import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "サナギラス" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "岩盤のような 硬い 殻に 覆われているが 力は 強く 暴れると 山も 崩れてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヨーギラス" },

	attacks: [
		{
			name: { ja: "すなしぶき" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ぶちかます" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801306,
				tcgplayer: 630217,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [247],
}

export default card
