import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "コイキング" },
	illustrator: "Framestore",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: { ja: "遥か 大昔は それなりに  強かったが 時が 経つに つれて どんどんどんどん 弱くなっていった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "じっとする" },
			cost: ["Water"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596450 },
		},
	],
	regulationMark: "C",
	rarity: "Common",
	dexId: [129],
}

export default card
