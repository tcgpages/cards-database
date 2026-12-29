import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ワニノコ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "小さいながらも 暴れん坊。 目の前で 動くものが あれば とにかく かみついてくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずでっぽう" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564902,
				tcgplayer: 599239,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [158],
}

export default card
