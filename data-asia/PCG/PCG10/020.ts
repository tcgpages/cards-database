import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "タマザラシ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 40,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "まるくなる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザによるダメージを受けない。" },
		},
		{
			name: { ja: "オーロラビーム" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765695 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765695 },
		},
	],
	rarity: "Common",
	dexId: [363],
}

export default card
