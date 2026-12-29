import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "アーボ" },
	illustrator: "Uta",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "とりポケモンの タマゴが 好物。 噛まずに 丸呑みするので 喉が 詰まって 気を 失うことも。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "しっぽのムチ" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481979,
				tcgplayer: 594964,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [23],
}

export default card
