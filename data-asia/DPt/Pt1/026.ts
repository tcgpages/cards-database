import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "コダック" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],
	stage: "Basic",
	level: 19,

	attacks: [
		{
			name: { ja: "ずつう" },
			cost: [],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、相手プレイヤーは、手札から「トレーナー」「サポーター」「スタジアム」を出して使えない。" },
		},
		{
			name: { ja: "めざめぬパワー" },
			damage: 30,
			cost: ["Water"],
			effect: { ja: "コインを1回投げウラなら、このワザのダメージはなくなり、自分をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678608 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678608,
				tcgplayer: 607033,
			},
		},
	],
	rarity: "Common",
	dexId: [54],
}

export default card
