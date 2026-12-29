import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ケンタロス" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "３本の 尻尾で 自分を たたき 戦う 気持ちを 高めると 全速力で 突っこんでくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とっしん" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
		{
			name: { ja: "いかりばくはつ" },
			damage: "30×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数ぶんコインを投げ、オモテの数×30ダメージ。" },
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
				cardmarket: 564535,
				tcgplayer: 603123,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564535,
				tcgplayer: 603123,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [128],
}

export default card
