import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "フローゼル" },
	illustrator: "Masahiko Ishii",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "はったつした うきぶくろで うかぶ。おぼれた ひとを きゅうじょする てつだいを している ポケモンだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブイゼル" },
	level: 29,

	attacks: [
		{
			name: { ja: "スクリューテール" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
		{
			name: { ja: "みずでっぽう" },
			damage: "40+",
			cost: ["Water", "Water"],
			effect: { ja: "ワザエネルギーよりも多く水エネルギーがついているなら、多い水エネルギー×20ダメージを追加。追加できるのは水エネルギー2個ぶんまで。" },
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
	rarity: "Rare",
	dexId: [419],
}

export default card
