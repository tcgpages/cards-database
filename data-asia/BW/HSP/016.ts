import { Card } from "../../../interfaces"
import Set from "../HSP"

const card: Card = {
	set: Set,
	name: { ja: "シママ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "雷雲で 空が おおわれると 現れる。 たてがみで 雷を キャッチして 電気を ためる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "うしろげり" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 875510 },
		},
	],
	rarity: "None",
	dexId: [522],
}

export default card
