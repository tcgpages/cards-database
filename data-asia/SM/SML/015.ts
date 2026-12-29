import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ギャラドスGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 230,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "コイキング" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "りゅうのいかり" },
			damage: 130,
			cost: ["Water", "Water", "Water", "Colorless"],
		},
		{
			name: { ja: "はかいこうせんGX" },
			damage: 240,
			cost: ["Water", "Water", "Water", "Colorless"],
			effect: { ja: "［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564709,
				tcgplayer: 596481,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [130],
}

export default card
