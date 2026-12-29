import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ゲッコウガEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 170,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ねらいうち" },
			cost: ["Water"],
			effect: { ja: "相手のポケモンを1匹選び、30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "アクアブラスト" },
			damage: 120,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601926,
				cardmarket: 552804,
			},
		},
	],
	rarity: "Promo",
	dexId: [658],
}

export default card
