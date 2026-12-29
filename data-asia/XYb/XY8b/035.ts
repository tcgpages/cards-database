import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ガラガラ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "骨は 大事な 武器である。 ブーメランのように 投げて 獲物に ぶつけ 気絶させる。" },
	stage: "Stage1",
	evolveFrom: { ja: "カラカラ" },

	attacks: [
		{
			name: { ja: "ねらいうち" },
			cost: ["Fighting"],
			effect: { ja: "相手のポケモンを1匹選び、30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "ほねふうしゃ" },
			damage: 60,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のバトルポケモンが「ポケモンEX」なら、このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563418,
				tcgplayer: 604092,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563418 },
		},
	],
	rarity: "Uncommon",
	dexId: [105],
}

export default card
