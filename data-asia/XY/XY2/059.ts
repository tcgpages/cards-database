import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ヌメイル" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 80,
	types: ["Dragon"],

	description: { ja: "なんでも 溶かしてしまう 粘液を 分泌して 敵を 撃退する。 目玉は 退化して 見えていない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒスイ ヌメイル" },

	attacks: [
		{
			name: { ja: "ぬめぬめ" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "ひっぱたく" },
			damage: 40,
			cost: ["Water", "Fairy", "Colorless"],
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
				cardmarket: 564362,
				tcgplayer: 603405,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564362,
				tcgplayer: 603405,
			},
		},
	],
	rarity: "Common",
	dexId: [705],
}

export default card
