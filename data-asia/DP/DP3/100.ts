import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "パッチール" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "おなじ ブチもようの パッチールは いない。フラフラした あしどりで あいての ねらいを はずす。" },
	stage: "Basic",
	level: 25,

	attacks: [
		{
			name: { ja: "だしぬく" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の上と下から、カードをそれぞれ1枚ずつ引く。" },
		},
		{
			name: { ja: "シンクロパンチ" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "自分の基本エネルギーのタイプと相手のエネルギーのタイプが1つでも同じなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698883,
				tcgplayer: 605978,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698883,
				tcgplayer: 605978,
			},
		},
	],
	rarity: "Common",
	dexId: [327],
}

export default card
