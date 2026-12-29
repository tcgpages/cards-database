import { Card } from "../../../interfaces"
import Set from "../MMB-S"

const card: Card = {
	set: Set,
	name: { ja: "ジヘッド" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Dragon"],

	description: { ja: "２つの 頭は 仲が 悪く 相手より 多く 食べることで 主導権を 握ろうと する。" },
	stage: "Stage1",
	evolveFrom: { ja: "モノズ" },

	attacks: [
		{
			name: { ja: "たたきつける" },
			damage: "30×",
			cost: ["Psychic", "Darkness"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792349,
				tcgplayer: 606467,
			},
		},
	],
	rarity: "None",
	dexId: [634],
}

export default card
