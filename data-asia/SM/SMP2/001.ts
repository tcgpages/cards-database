import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "フシギダネ" },
	illustrator: "MPC Film",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "生まれたときから 背中に 不思議な タネが 植えてあって 体と ともに 育つという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ともだちをさがす" },
			cost: ["Grass"],
			effect: { ja: "自分の山札にある草ポケモンを1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596440 },
		},
	],
	regulationMark: "C",
	rarity: "Common",
	dexId: [1],
}

export default card
