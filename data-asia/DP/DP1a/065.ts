import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "カイリキー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "4ほんの うでを めにもとまらぬ はやさで うごかし 2びょうかんに 1000ぱつの パンチを くりだす。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴーリキー" },
	level: 59,

	attacks: [
		{
			name: { ja: "リベンジ" },
			damage: "20+",
			cost: ["Fighting"],
			effect: { ja: "前の相手の番に、相手のワザによるダメージで、自分のポケモンがきぜつしていたなら、50ダメージを追加。" },
		},
		{
			name: { ja: "ばくれつパンチ" },
			damage: "60+",
			cost: ["Fighting", "Fighting", "Fighting"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加し、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Rare",
	dexId: [68],
}

export default card
