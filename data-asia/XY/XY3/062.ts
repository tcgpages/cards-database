import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ズルッグ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "皮を 首まで 引き上げて 防御の 姿勢。 ゴムのような 弾力で ダメージを 減らす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どつく" },
			damage: 30,
			cost: ["Darkness", "Darkness"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 564117 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564117 },
		},
	],
	rarity: "Common",
	dexId: [559],
}

export default card
