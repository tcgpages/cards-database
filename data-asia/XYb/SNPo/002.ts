import { Card } from "../../../interfaces"
import Set from "../SNPo"

const card: Card = {
	set: Set,
	name: { ja: "オンバーンBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Dragon"],
	stage: "BREAK",
	evolveFrom: { ja: "オンバーン" },

	attacks: [
		{
			name: { ja: "シンクロウーハー" },
			damage: "70+",
			cost: ["Psychic", "Darkness", "Colorless"],
			effect: { ja: "自分の手札と相手の手札が同じ枚数なら、80ダメージを追加。" },
		},
	],

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563255,
				tcgplayer: 606542,
			},
		},
	],
	rarity: "None",
	dexId: [715],
}

export default card
