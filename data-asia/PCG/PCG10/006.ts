import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ヒトカゲ" },
	illustrator: "Sachiko Adachi",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "えんまく" },
			damage: 10,
			cost: ["Fire"],
			effect: { ja: "次の相手の番、このワザを受けた相手は、ワザを使うときコインを1回投げウラなら、そのワザは失敗する。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765681 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765681 },
		},
	],
	rarity: "Common",
	dexId: [4],
}

export default card
