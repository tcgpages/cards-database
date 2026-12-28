import { Card } from "../../../interfaces"
import Set from "../XY-P"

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
			thirdParty: {
				tcgplayer: 601950,
				cardmarket: 552924,
			},
		},
	],
	rarity: "Promo",
	dexId: [705],
}

export default card
