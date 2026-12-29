import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "キレイハナ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "おおあめの きせつが おわると あたたかい ひざしに さそわれた キレイハナが おどりはじめる。" },
	stage: "Stage2",
	evolveFrom: { ja: "クサイハナ" },
	level: 38,

	attacks: [
		{
			name: { ja: "パラレルゲイン" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "自分のポケモン全員から、ダメージカウンターをそれぞれ1個ずつとる。" },
		},
		{
			name: { ja: "ブレンドかふん" },
			damage: "40+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分の場の「ラフレシア」「キレイハナ」の数×20ダメージを追加。コインを1回投げオモテなら、相手をやけどにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698314 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698314 },
		},
	],
	rarity: "Rare",
	dexId: [182],
}

export default card
