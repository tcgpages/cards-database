import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "バチュル" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "自分では 電気を つくれないので 他の 大きな ポケモンに とりつき 静電気を 吸いとる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とびつく" },
			damage: "10+",
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 568443 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 568443 },
		},
	],
	rarity: "Common",
	dexId: [595],
}

export default card
