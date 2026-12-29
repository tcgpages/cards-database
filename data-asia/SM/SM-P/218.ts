import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アローラ キュウコン" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 110,
	types: ["Fairy"],

	description: { ja: "穏やかな 気質。 キュウコンの リージョンフォームと わかるまでは 神の化身と 敬われていた。" },
	stage: "Stage1",
	evolveFrom: { ja: "アローラ ロコン" },

	attacks: [
		{
			name: { ja: "けとばす" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "スパイラルドレイン" },
			damage: 80,
			cost: ["Fairy", "Fairy", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598295,
				cardmarket: 469649,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [38],
}

export default card
