import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ユニラン" },
	illustrator: "match",
	category: "Pokemon",
	hp: 30,
	types: ["Psychic"],

	description: { ja: "サイコパワーを 放出して 襲ってきた 敵を 撃退。 テレパシーで 仲間と 会話する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ミニリンク" },
			damage: "10+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分のベンチに「ユニラン」がいるなら、30ダメージを追加。" },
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
				cardmarket: 562972,
				tcgplayer: 602914,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562972 },
		},
	],
	rarity: "Common",
	dexId: [577],
}

export default card
