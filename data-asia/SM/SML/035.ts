import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ラッキー" },
	illustrator: "sowsow",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "おいしく 栄養もある タマゴを 他のポケモンに 狙われるうちに 逃げ足が 速くなったらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すてみタックル" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564729 },
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [113],
}

export default card
