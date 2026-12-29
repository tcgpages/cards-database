import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ブラッキーGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 200,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "ひるがえす" },
			damage: 30,
			cost: ["Darkness"],
			effect: { ja: "のぞむなら、このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "シャドーバレット" },
			damage: 90,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "ナイトクライGX" },
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手の場のポケモンについているエネルギーを、2個トラッシュする。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598202,
				cardmarket: 469024,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [197],
}

export default card
