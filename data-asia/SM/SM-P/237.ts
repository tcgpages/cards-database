import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ルギア" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "海の神様と 伝えられる ポケモン。 嵐の 夜 姿を 見たという 話が 伝えられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "パワーチャージ" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "自分の山札にある基本エネルギーを1枚、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "ブラストウインド" },
			damage: 110,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598314,
				cardmarket: 469769,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [249],
}

export default card
