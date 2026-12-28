import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ディグダ" },
	illustrator: "Keiji Kinebuchi",
	category: "Pokemon",
	hp: 40,
	types: ["Fighting"],

	description: { ja: "地中の 浅い所を 移動。 掘り進んだ後は 地面が 盛り上がっているので すぐわかる。" },
	stage: "Basic",
	level: 8,

	abilities: [
		{
			type: "Ability",
			name: { ja: "もぐる" },
			effect: { ja: "このポケモンは、ベンチにいるかぎり、ワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ほりすすむ" },
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562509,
				tcgplayer: 606094,
			},
		},
	],
	rarity: "Common",
	dexId: [50],
}

export default card
