import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "コモルー" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 80,
	types: ["Dragon"],

	description: { ja: "あらゆる 攻撃を 跳ね返す。 丈夫すぎて 体が 重いため 少し 動きが 鈍い。" },
	stage: "Stage1",
	evolveFrom: { ja: "タツベイ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "かたいからだ" },
			effect: { ja: "このポケモンが受けるワザのダメージは「-10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ころがりタックル" },
			damage: 60,
			cost: ["Fire", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563655,
				tcgplayer: 603863,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563655,
				tcgplayer: 603863,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [372],
}

export default card
