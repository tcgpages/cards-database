import { Card } from "../../../interfaces"
import Set from "../SEK"

const card: Card = {
	set: Set,
	name: { ja: "カメックスV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "みずでっぽう" },
			damage: 30,
			cost: ["Water"],
		},
		{
			name: { ja: "げきりゅうほう" },
			damage: 200,
			cost: ["Water", "Water", "Water"],
			effect: { ja: "次の自分の番、このポケモンは「げきりゅうほう」が使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 523720,
				tcgplayer: 594259,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [9],
}

export default card
