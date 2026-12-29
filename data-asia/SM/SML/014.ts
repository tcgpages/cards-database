import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "コイキング" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: { ja: "遥か 大昔は それなりに 強かったが 時が 経つに つれて どんどんどんどん 弱くなっていった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はねる" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564708,
				tcgplayer: 596496,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [129],
}

export default card
