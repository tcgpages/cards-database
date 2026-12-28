import { Card } from "../../../interfaces"
import Set from "../M-P"

const card: Card = {
	set: Set,
	name: { ja: "ハリテヤマ" },
	illustrator: "GOSSAN",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],

	description: { ja: "力くらべが 大好き。 走ってくる 列車を 張り手で 止めてしまう パワーを 持つ。" },
	stage: "Stage1",
	evolveFrom: { ja: "マクノシタ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "どすこいキャッチャー" },
			effect: { ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ワイルドプレス" },
			damage: 210,
			cost: ["Fighting", "Fighting", "Fighting"],
			effect: { ja: "このポケモンにも70ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735440 },
		},
	],
	regulationMark: "I",
	rarity: "Promo",
	dexId: [297],
}

export default card
