import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "コイル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],

	description: { ja: "さゆうの ユニットから でんじはを だして くうちゅうを いどうする。でんきを たべる ポケモン。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "きんぞくおん" },
			cost: ["Metal"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
		{
			name: { ja: "きょうしん" },
			damage: "20+",
			cost: ["Metal", "Colorless"],
			effect: { ja: "相手がこんらんなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Common",
	dexId: [81],
}

export default card
