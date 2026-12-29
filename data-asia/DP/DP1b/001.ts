import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ヘラクロス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "こうぶつの じゅえきを もとめて もりに あつまる。たくましい ツノで あいてを ぶんなげる ちからもち。" },
	stage: "Basic",
	level: 29,

	attacks: [
		{
			name: { ja: "なげとばす" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
		{
			name: { ja: "つのできりさく" },
			damage: "30+",
			cost: ["Grass", "Grass"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [214],
}

export default card
