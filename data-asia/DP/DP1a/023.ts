import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "モウカザル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "しっぽの ほのおを ながく のばして からだを おおきく みせることで おそってきた てきを こわがらせる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒコザル" },
	level: 18,

	attacks: [
		{
			name: { ja: "ひのまい" },
			damage: 30,
			cost: ["Fire"],
			effect: { ja: "自分のトラッシュの炎エネルギーを1枚、自分につける。" },
		},
		{
			name: { ja: "みだれひっかき" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [391],
}

export default card
