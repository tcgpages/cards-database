import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "カイロスGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Grass"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "かいりきホーン" },
			damage: 110,
			cost: ["Grass", "Grass", "Colorless"],
		},
		{
			name: { ja: "ハサミギロチンGX" },
			damage: 160,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564699,
				tcgplayer: 596479,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [127],
}

export default card
