import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "アーケオス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "飛ぶよりも 走るほうが 得意で 時速４０キロで 駆けぬけた 勢いで 大空に 羽ばたく。" },
	stage: "Stage1",
	evolveFrom: { ja: "アーケン" },

	attacks: [
		{
			name: { ja: "アクロバット" },
			damage: "20+",
			cost: ["Fighting"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
		},
		{
			name: { ja: "スピードダイブ" },
			damage: 100,
			cost: ["Fighting", "Fighting"],
			effect: { ja: "このポケモンの残りHPが「50」以下なら、このワザのダメージは「50」になる。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567557,
				tcgplayer: 602706,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 567557,
				tcgplayer: 602706,
			},
		},
	],
	rarity: "Rare",
	dexId: [567],
}

export default card
