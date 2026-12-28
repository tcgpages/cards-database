import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "イーブイ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "今 現在の 調査では なんと ８種類もの ポケモンへ 進化する 可能性を 持つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さけび" },
			cost: ["Colorless"],
			effect: { ja: "おたがいのバトルポケモンを、それぞれこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598364,
				cardmarket: 469994,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [133],
}

export default card
