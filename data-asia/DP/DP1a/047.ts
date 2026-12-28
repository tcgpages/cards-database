import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ゲンガー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "ものかげに すがたを かくす。ゲンガーの ひそんでいる へやは おんどが 5ど さがると いわれる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴースト" },
	level: 39,

	attacks: [
		{
			name: { ja: "ライフダウン" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手の残りHPが「10」になるように、相手にダメージカウンターをのせる。" },
		},
		{
			name: { ja: "かげのまい" },
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "ダメージカウンター4個を、相手のポケモンに好きなようにのせる。その後、自分を自分のベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+30" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Rare",
	dexId: [94],
}

export default card
