import { Card } from "../../../interfaces"
import Set from "../DPt3-Sg"

const card: Card = {
	set: Set,
	name: { ja: "チルタリスC" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Basic",
	level: 59,

	attacks: [
		{
			name: { ja: "うたう" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "ソニックウイング" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このワザは、相手の抵抗力に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 676473 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676473 },
		},
	],
	rarity: "None",
	dexId: [334],
	suffix: "SP",
}

export default card
