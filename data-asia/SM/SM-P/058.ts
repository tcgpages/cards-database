import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "キテルグマ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "圧倒的な 筋力を 持つ 非常に 危険な ポケモン。 生息地は 基本 立ち入り禁止。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヌイコグマ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "あらかせぎ" },
			effect: { ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。自分の山札を3枚引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "デンジャラスブロー" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンがたねポケモンなら、60ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598135,
				cardmarket: 468659,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [760],
}

export default card
