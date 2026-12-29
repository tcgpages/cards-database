import { Card } from "../../../interfaces"
import Set from "../SMK"

const card: Card = {
	set: Set,
	name: { ja: "スターミーGX" },
	illustrator: "PLANETA Otani",
	category: "Pokemon",
	hp: 190,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ヒトデマン" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "スターストリーム" },
			damage: 40,
			cost: ["Water"],
			effect: { ja: "自分のトラッシュにある水エネルギーを2枚、自分のポケモン1匹につける。" },
		},
		{
			name: { ja: "かいてんアタック" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ハイドロポンプGX" },
			damage: "40+",
			cost: ["Colorless"],
			effect: { ja: "このポケモンについている水エネルギーの数×40ダメージ追加。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 564778 },
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [121],
}

export default card
