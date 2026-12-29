import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ポッタイシ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "むれを つくらずに 1ぴきで いる。じぶんが いちばん えらいと どのポッタイシも かんがえているようだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポッチャマ" },
	level: 20,

	attacks: [
		{
			name: { ja: "アクアシャワー" },
			cost: ["Water"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "しおみず" },
			cost: ["Water", "Water"],
			effect: { ja: "ダメージカウンターがのっている相手のポケモン1匹に、40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [394],
}

export default card
