import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ミノマダム" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "ミノムッチから 進化したとき ミノが 体の 一部に なった。 一生 ミノを 脱ぐことはない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミノムッチ" },

	attacks: [
		{
			name: { ja: "すなしぶき" },
			damage: 30,
			cost: ["Fighting"],
		},
		{
			name: { ja: "ツインボンバー" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチに「ガーメイル」がいるなら、60ダメージを追加。" },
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
				cardmarket: 562979,
				tcgplayer: 602921,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562979 },
		},
	],
	rarity: "Common",
	dexId: [413],
}

export default card
