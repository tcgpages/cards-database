import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ソルロック" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "太陽エネルギーが パワーの 源 なので 昼間は 強い。 回転すると 体が 光る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "コスモスピン" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "自分のベンチに「ルナトーン」がいるなら、30ダメージを追加。" },
		},
		{
			name: { ja: "ソーラービーム" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564461,
				tcgplayer: 603193,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564461,
				tcgplayer: 603193,
			},
		},
	],
	rarity: "Common",
	dexId: [338],
}

export default card
