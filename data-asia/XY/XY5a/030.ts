import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "サイドン" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "進化して 後ろ足だけで 立つようになった。 ツノで 突かれると 岩石にも 穴が 開いてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "サイホーン" },

	attacks: [
		{
			name: { ja: "とっしん" },
			damage: 50,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
		{
			name: { ja: "つのドリル" },
			damage: 70,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563864,
				tcgplayer: 603694,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563864,
				tcgplayer: 603694,
			},
		},
	],
	rarity: "Common",
	dexId: [112],
}

export default card
