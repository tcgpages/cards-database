import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ミノムッチ くさきのミノ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "つめたい こがらしを ふせぐため こえだや おちばを ざいりょうに ミノを つくり からだを おおう。" },
	stage: "Basic",
	level: 10,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ミノをまとう" },
			effect: { ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。自分のトラッシュの草の基本エネルギーを1枚、このポケモンにつける。" },
		},
	],

	attacks: [
		{
			name: { ja: "くさミノたいあたり" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "自分に草エネルギーがついているなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698783,
				tcgplayer: 605892,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698783,
				tcgplayer: 605892,
			},
		},
	],
	rarity: "Common",
	dexId: [412],
}

export default card
