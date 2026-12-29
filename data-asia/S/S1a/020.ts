import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "コイキング" },
	illustrator: "kanahei",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: { ja: "力も スピードも ほとんどダメ。 世界で 一番 弱くて 情けない ポケモンだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はねにげ" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570203 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [129],
}

export default card
