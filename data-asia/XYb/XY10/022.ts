import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ロトム" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "プラズマで できた 体を 持つ。 電化製品に 潜りこみ 悪さを することで 知られている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エネドロー" },
			cost: ["Lightning"],
			effect: { ja: "自分の山札から基本エネルギーを1枚選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "プラズマジック" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のポケモン全員にのっているダメカンをそれぞれ2個ずつ選び、相手のバトルポケモンにのせ替える。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 562964 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562964 },
		},
	],
	rarity: "Uncommon",
	dexId: [479],
}

export default card
