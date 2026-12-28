import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "パッチール" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Basic",
	level: 27,

	attacks: [
		{
			name: { ja: "シンクロリムーブ" },
			cost: ["Colorless"],
			effect: { ja: "自分についているエネルギーと同じタイプのエネルギーを1個、相手からトラッシュ。" },
		},
		{
			name: { ja: "やさしいパンチ" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手にダメージカウンターがのっているなら、このワザのダメージは「10」になる。" },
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
				cardmarket: 677628,
				tcgplayer: 607431,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677628 },
		},
	],
	rarity: "Rare",
	dexId: [327],
}

export default card
