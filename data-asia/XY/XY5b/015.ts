import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ラグラージ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "大型船を 引っ張って 泳ぐ パワーの 持ち主。 太い 腕の 一振りで 相手を たたきのめす。" },
	stage: "Stage2",
	evolveFrom: { ja: "ヌマクロー" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "α（アルファ）グロウ" },
			effect: { ja: "このポケモンに、手札からエネルギーをつけるとき、同時に2枚までつけられる。（ワザ・特性・トレーナーズでつける場合はのぞく。）" },
		},
		{
			type: "Ability",
			name: { ja: "ダイビングサーチ" },
			effect: { ja: "自分の山札から好きなカードを1枚選ぶ。残りの山札を切り、選んだカードを山札の上にもどす。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ハイドロポンプ" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563769,
				tcgplayer: 603792,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563769,
				tcgplayer: 603792,
			},
		},
	],
	rarity: "Rare",
	dexId: [260],
}

export default card
