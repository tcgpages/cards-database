import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ガオガエンV" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 220,
	types: ["Fire"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "グランドフレイム" },
			damage: 90,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分のトラッシュから炎エネルギーを2枚まで選び、ベンチポケモン1匹につける。" },
		},
		{
			name: { ja: "フレアドライバー" },
			damage: 220,
			cost: ["Fire", "Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 481774 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [727],
}

export default card
