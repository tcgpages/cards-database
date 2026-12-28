import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "ザングース" },
	illustrator: "Yuya Oka",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "ハブネークとは 因縁の あいだ。 出会うと すかさず 前足の ツメを 広げて 威嚇するのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 40,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744987,
				tcgplayer: 589068,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [335],
}

export default card
