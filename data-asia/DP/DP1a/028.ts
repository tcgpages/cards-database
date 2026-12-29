import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "マリル" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "しっぽを うきぶくろにして すいちゅうに もぐる。かわぞこの みずくさが こうぶつ。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "自分が「ルリリ」から進化しているなら、20ダメージを追加。" },
		},
		{
			name: { ja: "スプラッシュターン" },
			damage: 20,
			cost: ["Water", "Water"],
			effect: { ja: "自分を自分のベンチポケモンと入れ替える。" },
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
	dexId: [183],
}

export default card
