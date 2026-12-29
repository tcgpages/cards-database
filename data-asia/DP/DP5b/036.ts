import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "サワムラー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "あしが ２ばいの ながさに のびる。 はじめて たたかう あいては その まあいの ひろさに おどろく。" },
	stage: "Basic",
	level: 24,

	attacks: [
		{
			name: { ja: "こんじょうげり" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "自分の進化前に「バルキー」のカードがあるとき、のぞむなら、このワザのダメージを、バトルポケモンではなくベンチポケモン1匹に与えてよい。" },
		},
		{
			name: { ja: "メガトンキック" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698398,
				tcgplayer: 606971,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698398,
				tcgplayer: 606971,
			},
		},
	],
	rarity: "Common",
	dexId: [106],
}

export default card
