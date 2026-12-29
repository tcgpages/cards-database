import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "カラカラ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "死に別れた 母親を 思い出し 泣いてしまうとき 頭に かぶった ホネが からからと 音を 立てる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 10,
			cost: ["Fighting"],
		},
		{
			name: { ja: "たたく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 569098 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569098 },
		},
	],
	rarity: "Common",
	dexId: [104],
}

export default card
