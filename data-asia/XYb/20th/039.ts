import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "ピッピ" },
	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "満月の夜 ピッピが 集まって ダンスを 踊る様子を 見ると 幸せに なれると 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つきのひかり" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "はたく" },
			damage: 20,
			cost: ["Fairy", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563070,
				tcgplayer: 605201,
			},
		},
	],
	rarity: "None",
	dexId: [35],
}

export default card
