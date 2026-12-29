import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ビッパ" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "いつも 大木や 石を かじって 丈夫な 前歯を 削っている。 水辺に 巣を 作り 暮らす。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "α（アルファ）回復" },
			effect: { ja: "このポケモンのHPが回復するとき、その回復する量は2倍になる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ずぶぬれ" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンに水エネルギーがついているなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563812,
				tcgplayer: 603733,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563812,
				tcgplayer: 603733,
			},
		},
	],
	rarity: "Common",
	dexId: [399],
}

export default card
