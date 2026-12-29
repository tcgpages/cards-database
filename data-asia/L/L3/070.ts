import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "カイオーガ&グラードンLEGEND" },
	illustrator: "Shinji Higuchi & Sachiko Eba",
	category: "Pokemon",
	hp: 150,
	types: ["Water", "Fighting"],
	stage: "Basic",
	suffix: "Legend",

	attacks: [
		{
			name: { ja: "ジャイアントウェーブ" },
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: {
				ja: "相手の山札を上から5枚トラッシュし、その中のエネルギーの枚数×30ダメージを、相手のベンチポケモン全員に与える。［ベンチへのダメージは弱点・抵抗力の計算をしない。］",
			},
		},
		{
			name: { ja: "だいふんか" },
			damage: "100×",
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分の山札を上から5枚トラッシュし、その中のエネルギーの枚数×100ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }, { type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 668855 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 668855 },
		},
	],
	rarity: "LEGEND",
	dexId: [382, 383],
}

export default card
