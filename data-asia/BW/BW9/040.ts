import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ゴーリキー" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "体を 鍛えるために 喜んで 重い 荷物を 運ぶので 人の代わりに 力仕事をする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ワンリキー" },

	attacks: [
		{
			name: { ja: "どたんばチョップ" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "このポケモンの残りHPが「10」なら、70ダメージを追加。" },
		},
		{
			name: { ja: "ちきゅうなげ" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567552,
				tcgplayer: 602747,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567552,
				tcgplayer: 602747,
			},
		},
	],
	rarity: "Common",
	dexId: [67],
}

export default card
