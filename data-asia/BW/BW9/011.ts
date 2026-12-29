import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "メラルバ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "太陽から 生まれたと いわれる。 進化するとき ツノから 吹きだした 炎で 全身を 包みこむ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほのお" },
			damage: 10,
			cost: ["Fire"],
		},
		{
			name: { ja: "ひのこ" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567523,
				tcgplayer: 602744,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567523,
				tcgplayer: 602744,
			},
		},
	],
	rarity: "Common",
	dexId: [636],
}

export default card
