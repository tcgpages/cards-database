import { Card } from "../../../interfaces"
import Set from "../SZD"

const card: Card = {
	set: Set,
	name: { ja: "ジヘッド" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Dragon"],

	description: { ja: "２つの 頭は 仲が 悪く 争うように エサを 食べるため いつも エサを 食べ過ぎてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "モノズ" },

	attacks: [
		{
			name: { ja: "すいこむ" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから悪エネルギーを2枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "リューズヘッド" },
			damage: 40,
			cost: ["Psychic", "Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604880,
				cardmarket: 568983,
			},
		},
	],
	rarity: "None",
	dexId: [634],
}

export default card
