import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ナゲツケサル" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "２０匹前後の グループを つくる。 その結束は 非常に 固く 絶対 仲間を 見捨てない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なげつける" },
			cost: ["Fighting"],
			effect: { ja: "相手のベンチポケモン1匹に、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "チームプレイ" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のベンチの「ナゲツケサル」の数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598108,
				cardmarket: 468524,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [766],
}

export default card
