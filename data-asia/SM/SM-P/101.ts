import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ラティアス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "テレパシーで 気持ちを 通わせる。 光を 屈折させる 羽毛で 体を 包み 姿を 消す。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "フライトサポート" },
			effect: { ja: "このポケモンがいるかぎり、自分の「ラティオス」全員のにげるためのエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ミストゲイル" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "自分のベンチポケモン全員のHPを、それぞれ「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598178,
				cardmarket: 468889,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [380],
}

export default card
