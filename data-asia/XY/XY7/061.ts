import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ニャース" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "まるいものが 大好き。 夜な夜な 出かけては 落ちている コインを 拾い 集めて 帰ってくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ワルぶる" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "このポケモンに悪エネルギーがついているなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563573,
				tcgplayer: 603950,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563573,
				tcgplayer: 603950,
			},
		},
	],
	rarity: "Common",
	dexId: [52],
}

export default card
