import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ラティオス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Dragon"],

	description: { ja: "高い 知能を 持ち 人間の 言葉を 理解する。 争いを 嫌う 優しい ポケモンだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エネドロー" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "自分の山札にある基本エネルギーを1枚、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "ラスターパージ" },
			damage: 140,
			cost: ["Water", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンについているエネルギーを、すべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598334,
				cardmarket: 469844,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [381],
}

export default card
