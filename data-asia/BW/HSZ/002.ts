import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "ツタージャ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "知能が 高く とても 冷静。 太陽の 光を たっぷり 浴びると 動きが 鋭くなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つるのムチ" },
			damage: 10,
			cost: ["Grass"],
		},
		{
			name: { ja: "いあいぎり" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568889 },
		},
	],
	rarity: "None",
	dexId: [495],
}

export default card
