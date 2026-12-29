import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "チョンチー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "プラスと マイナスの でんきを しょくしゅの さきから ながす。 てきを かんでんさせてしまうのだ。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "ひれカッター" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "アクアスパーク" },
			damage: "20+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分に水エネルギーがついているなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698477,
				tcgplayer: 606890,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698477,
				tcgplayer: 606890,
			},
		},
	],
	rarity: "Common",
	dexId: [170],
}

export default card
