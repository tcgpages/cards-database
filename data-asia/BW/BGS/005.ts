import { Card } from "../../../interfaces"
import Set from "../BGS"

const card: Card = {
	set: Set,
	name: { ja: "バチュル" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 30,
	types: ["Lightning"],

	description: { ja: "体の 大きな ポケモンに 取りついて 静電気を 吸い取り 蓄電袋に 電気を ためる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "むしくい" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 569314 },
		},
	],
	rarity: "None",
	dexId: [595],
}

export default card
