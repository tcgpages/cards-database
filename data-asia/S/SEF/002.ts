import { Card } from "../../../interfaces"
import Set from "../SEF"

const card: Card = {
	set: Set,
	name: { ja: "フシギバナVMAX" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 330,
	types: ["Grass"],
	stage: "VMAX",
	evolveFrom: { ja: "フシギバナV" },

	attacks: [
		{
			name: { ja: "フォレストストーム" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の場のポケモンについている草エネルギーの数×30ダメージ。" },
		},
		{
			name: { ja: "キョダイブルーム" },
			damage: 210,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 523620,
				tcgplayer: 594304,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [3],
}

export default card
