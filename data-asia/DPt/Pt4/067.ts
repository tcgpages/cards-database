import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ラッタ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "コラッタ" },
	level: 31,

	attacks: [
		{
			name: { ja: "よびつける" },
			cost: ["Colorless"],
			effect: { ja: "相手の手札を見る。その中に「サポーター」があるなら、そのうち1枚をトラッシュ。その後、トラッシュしたカードの効果を、このワザの効果として使う。" },
		},
		{
			name: { ja: "のびるまえば" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "自分に「ポケモンのどうぐ」がついているなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676217,
				tcgplayer: 607713,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676217 },
		},
	],
	rarity: "Rare",
	dexId: [20],
}

export default card
