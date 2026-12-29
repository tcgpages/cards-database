import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "名探偵ピカチュウ" },
	illustrator: "MPC Film",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "推理が 得意で 自称 「名探偵」。 探偵風の 帽子が トレードマーク。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "めいすいり" },
			cost: ["Lightning"],
			effect: { ja: "自分の山札を上から4枚見て、その中にあるカードを1枚、手札に加える。残りのカードは山札にもどして切る。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596453 },
		},
	],
	regulationMark: "C",
	rarity: "Uncommon",
	dexId: [25],
}

export default card
