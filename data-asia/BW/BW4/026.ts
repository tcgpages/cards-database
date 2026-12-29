import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "プラスル" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "火花の ボンボンを 作って 仲間を 応援する。 電柱から 電気を 吸い取る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "タッグドロー" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札をすべて山札にもどし、山札を切る。その後、山札を4枚引く。自分のベンチに「マイナン」がいるなら、さらに4枚引く。" },
		},
		{
			name: { ja: "プラスイオン" },
			damage: "20+",
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569259,
				tcgplayer: 601406,
			},
		},
	],
	rarity: "Common",
	dexId: [311],
}

export default card
