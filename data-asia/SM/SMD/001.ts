import { Card } from "../../../interfaces"
import Set from "../SMD"

const card: Card = {
	set: Set,
	name: { ja: "モクロー" },
	illustrator: "Tomiyasu Daiki",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "警戒心が 強い。 昼は 光合成で 力を 溜めて 夜になったら 活動開始。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひとやすみ" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
		{
			name: { ja: "つつく" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 561342,
				tcgplayer: 598630,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [722],
}

export default card
