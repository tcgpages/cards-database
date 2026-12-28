import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ビークイン" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "胴体が 子供たちの 巣穴に なっている。 ミツハニーの 集めた ミツで 子供たちを 育てる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミツハニー" },

	attacks: [
		{
			name: { ja: "じょうほうしゅうしゅう" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "のぞむなら、自分の手札が6枚になるように、山札を引いてよい。" },
		},
		{
			name: { ja: "ビーリベンジ" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュにあるポケモンの枚数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563522,
				tcgplayer: 603988,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563522,
				tcgplayer: 603988,
			},
		},
	],
	rarity: "Common",
	dexId: [416],
}

export default card
