import { Card } from "../../../interfaces"
import Set from "../M-P"

const card: Card = {
	set: Set,
	name: { ja: "ゲッコウガex" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 300,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "ゲコガシラ" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "おんみつぎり" },
			cost: ["Water"],
			effect: { ja: "相手のポケモン1匹に、そのポケモンにのっているダメカンの数×30ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "アクアエッジ" },
			damage: 160,
			cost: ["Water", "Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["30th-anniversary"],
			thirdParty: { tcgplayer: 735432 },
		},
	],
	regulationMark: "J",
	rarity: "Promo",
	dexId: [658],
}

export default card
