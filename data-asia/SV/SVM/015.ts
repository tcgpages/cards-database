import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ワカシャモ" },
	illustrator: "Fujimoto Gold",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "戦いに なると 体内の 炎が 激しく 燃え上がる。 キックは 破壊力 抜群だ。" },
	stage: "Stage1",
	evolveFrom: { ja: "アチャモ" },

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 50,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801242,
				tcgplayer: 630169,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [256],
}

export default card
