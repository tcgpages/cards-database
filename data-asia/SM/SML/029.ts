import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ピッピ" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "人気だが 数が 少ないので 貴重。 むやみに 見せびらかすと 泥棒に 狙われるぞ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Fairy"],
		},
		{
			name: { ja: "つきよのダンス" },
			damage: 30,
			cost: ["Fairy", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564723 },
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [35],
}

export default card
