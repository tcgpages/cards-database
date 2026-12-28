import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "バンギラスex" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 340,
	types: ["Darkness"],
	stage: "Stage2",
	evolveFrom: { ja: "サナギラス" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "おしつぶす" },
			damage: "50×",
			cost: ["Colorless"],
			effect: { ja: "このポケモンについているエネルギーの数×50ダメージ。" },
		},
		{
			name: { ja: "タイラントクラッシュ" },
			damage: 150,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801321,
				tcgplayer: 630232,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [248],
}

export default card
