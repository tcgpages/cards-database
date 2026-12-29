import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "ケンタロス" },
	illustrator: "Kagemaru Himeno",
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
			thirdParty: {
				cardmarket: 563077,
				tcgplayer: 605262,
			},
		},
	],
	rarity: "None",
	dexId: [128],
}

export default card
