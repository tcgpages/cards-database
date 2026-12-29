import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "モココ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "ふかふかの 毛に 電気を ためこむ。 蓄えすぎて ところどころ つるつるに 禿げあがって しまった。" },
	stage: "Stage1",
	evolveFrom: { ja: "メリープ" },

	attacks: [
		{
			name: { ja: "バチバチ" },
			damage: 40,
			cost: ["Lightning"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481849,
				tcgplayer: 594938,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [180],
}

export default card
