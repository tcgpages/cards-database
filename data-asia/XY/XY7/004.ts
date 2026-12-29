import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "キレイハナ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "大雨の 季節が 終わると 暖かい 日差しに 誘われた キレイハナが 踊りはじめる。" },
	stage: "Stage2",
	evolveFrom: { ja: "クサイハナ" },

	attacks: [
		{
			name: { ja: "ウインドミル" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "フラワーミキサー" },
			damage: 60,
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分の場のポケモンについている草エネルギーを好きなだけ選び、自分のポケモンに好きなようにつけ替える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563516,
				tcgplayer: 603908,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563516,
				tcgplayer: 603908,
			},
		},
	],
	rarity: "Common",
	dexId: [182],
}

export default card
