import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ダブラン" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "分裂した ２つの 脳みそで 同じことを 考えると だせる サイコパワーは 最高と なる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ユニラン" },

	attacks: [
		{
			name: { ja: "ダブルリンク" },
			damage: "10+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分のベンチにそれぞれ、「ユニラン」がいるなら30ダメージを追加、「ダブラン」がいるなら60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562973,
				tcgplayer: 602915,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562973 },
		},
	],
	rarity: "Common",
	dexId: [578],
}

export default card
