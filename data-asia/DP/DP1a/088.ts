import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ピッピ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "あいくるしい しぐさで だいにんき。しずかな やまおくで なかまたちと くらしていると かんがえられている。" },
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "うたう" },
			cost: ["Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "ムーンインパクト" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分が「ピィ」から進化しているなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Common",
	dexId: [35],
}

export default card
