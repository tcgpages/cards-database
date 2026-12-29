import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ラグラージ" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],

	description: { ja: "大型船を 引っ張って 泳ぐ パワーの 持ち主。 太い 腕の 一振りで 相手を たたきのめす。" },
	stage: "Stage2",
	evolveFrom: { ja: "ヌマクロー" },

	attacks: [
		{
			name: { ja: "ウォーターアロー" },
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモンを1匹選び、60ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "たきのぼり" },
			damage: 120,
			cost: ["Water", "Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563768,
				tcgplayer: 603791,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563768,
				tcgplayer: 603791,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [260],
}

export default card
