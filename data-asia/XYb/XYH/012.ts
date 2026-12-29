import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "メガタブンネEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Colorless"],
	stage: "MEGA",
	evolveFrom: { ja: "タブンネEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "マジカルシンフォニー" },
			damage: 110,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "この番、手札からサポートを出して使っていたなら、相手のベンチポケモンを1匹選び、そのポケモンにも50ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562886,
				tcgplayer: 605431,
			},
		},
	],
	rarity: "None",
	dexId: [531],
}

export default card
