import { Card } from "../../../interfaces"
import Set from "../WCS23"

const card: Card = {
	set: Set,
	name: { ja: "パモ" },
	illustrator: "sowsow",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "頬の 電気袋は 未発達。 前脚の 肉球で 懸命に 擦ると ようやく 発電できる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "バチバチ" },
			damage: 20,
			cost: ["Lightning"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 723872,
				tcgplayer: 593327,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [921],
}

export default card
