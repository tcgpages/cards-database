import { Card } from "../../../interfaces"
import Set from "../SP2"

const card: Card = {
	set: Set,
	name: { ja: "ダダリンVMAX" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 330,
	types: ["Grass"],
	stage: "VMAX",
	evolveFrom: { ja: "ダダリンV" },

	attacks: [
		{
			name: { ja: "ブンブンチェーン" },
			cost: ["Grass"],
			effect: { ja: "相手のポケモン1匹に、このポケモンについている草エネルギーの数×30ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "ダイアンカー" },
			damage: 240,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「ダイアンカー」が使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 524795 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [781],
}

export default card
