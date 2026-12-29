import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "イノムー" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "長い 体毛に 覆われて 目の前の 様子が わからず ひたすらに 突進を 繰り返す。" },
	stage: "Stage1",
	evolveFrom: { ja: "ウリムー" },

	attacks: [
		{
			name: { ja: "つきとばす" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "むれのあしおと" },
			damage: "30+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分の場にいる「ウリムー」「イノムー」「マンムー」のにげるために必要なエネルギーの合計×10ダメージを追加。" },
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
				cardmarket: 563421,
				tcgplayer: 604106,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563421 },
		},
	],
	rarity: "Uncommon",
	dexId: [221],
}

export default card
