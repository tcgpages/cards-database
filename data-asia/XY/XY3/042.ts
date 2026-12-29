import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ワンリキー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "ゴローンを 何度も 上げ下ろしして 全身の 筋肉を 鍛える。 あらゆる 格闘技を 使う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "げんこつ" },
			damage: 10,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564097,
				tcgplayer: 603499,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564097 },
		},
	],
	rarity: "Common",
	dexId: [66],
}

export default card
