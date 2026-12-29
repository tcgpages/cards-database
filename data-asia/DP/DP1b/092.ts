import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ホーホー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "いつも いっぽんあしで たっている。こうげきを うけても 2ほんあしで ふんばるようなことは しない。" },
	stage: "Basic",
	level: 7,

	attacks: [
		{
			name: { ja: "さいみんじゅつ" },
			cost: ["Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "いっぱつげり" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Common",
	dexId: [163],
}

export default card
