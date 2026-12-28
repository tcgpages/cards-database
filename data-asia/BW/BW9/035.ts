import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ダブラン" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "分裂した ２つの 脳みそで 同じことを 考えると だせる サイコパワーは 最高と なる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ユニラン" },

	attacks: [
		{
			name: { ja: "ねんじる" },
			damage: "20+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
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
				cardmarket: 567547,
				tcgplayer: 602720,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567547,
				tcgplayer: 602720,
			},
		},
	],
	rarity: "Common",
	dexId: [578],
}

export default card
