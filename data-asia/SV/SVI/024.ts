import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツー" },
	illustrator: "kantaro",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "ミュウの 遺伝子を 組み替えて  生み出された。ポケモンで 一番  凶暴な 心を 持つという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちょうねんりき" },
			damage: 100,
			cost: ["Psychic", "Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761044 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [150],
}

export default card
