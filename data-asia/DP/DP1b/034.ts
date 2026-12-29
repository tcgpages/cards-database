import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ブイゼル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "くびに ある うきぶくろに くうきを ためると うきわのように ふくらむ。すいめんに かおを だして うかぶ。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "みずあそび" },
			damage: "10+",
			cost: ["Water"],
			effect: { ja: "自分のエネルギーの数が、相手のエネルギーの数より少ないなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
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
	dexId: [418],
}

export default card
