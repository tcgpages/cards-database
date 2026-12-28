import { Card } from "../../../interfaces"
import Set from "../XY-P"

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
			thirdParty: {
				tcgplayer: 602154,
				cardmarket: 553963,
			},
		},
	],
	rarity: "Promo",
	dexId: [52],
}

export default card
