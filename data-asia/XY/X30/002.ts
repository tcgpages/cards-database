import { Card } from "../../../interfaces"
import Set from "../X30"

const card: Card = {
	set: Set,
	name: { ja: "プクリン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 100,
	types: ["Fairy"],

	description: { ja: "２匹 寄り添いあうと お互いの 毛皮が 気持ち良すぎて 離れられなく なってしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "プリン" },

	attacks: [
		{
			name: { ja: "バルーンボンバー" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "このポケモンについているエネルギーの数×20ダメージ。" },
		},
		{
			name: { ja: "すてみタックル" },
			damage: 90,
			cost: ["Fairy", "Fairy", "Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564413,
				tcgplayer: 606013,
			},
		},
	],
	rarity: "None",
	dexId: [40],
}

export default card
