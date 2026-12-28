import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ポッチャマ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "プライドが たかく ひとから たべものを もらう ことを きらう。ながい うぶげが さむさを ふせぐ。" },
	stage: "Basic",
	level: 9,

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 10,
			cost: [],
		},
		{
			name: { ja: "みずしぶき" },
			damage: "20+",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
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
	dexId: [393],
}

export default card
