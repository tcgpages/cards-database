import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アローラ キュウコン" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 110,
	types: ["Fairy"],

	description: { ja: "雪山で 迷った 人間を 麓まで 案内 してくれるのは さっさと 追い払いたいからだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "アローラ ロコン" },

	attacks: [
		{
			name: { ja: "ちりふぶき" },
			damage: "10×",
			cost: [],
			effect: { ja: "自分のトラッシュにある「ポケモンのどうぐ」の枚数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598466,
				cardmarket: 471579,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [38],
}

export default card
