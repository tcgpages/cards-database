import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ゴマゾウ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "じゃれている つもりで はなを ふりまわしてくるが かなりの ちからなので あぶない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "じたばた" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 608577,
				cardmarket: 566152,
			},
		},
	],
	rarity: "Promo",
	dexId: [231],
}

export default card
