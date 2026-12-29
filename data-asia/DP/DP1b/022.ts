import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ヒコザル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],

	description: { ja: "だんがいぜっぺきを みがるに のぼり いわやまの うえで せいかつする。ほのおを けして ねむる。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: [],
		},
		{
			name: { ja: "ひのこ" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分の炎エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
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
	dexId: [390],
}

export default card
