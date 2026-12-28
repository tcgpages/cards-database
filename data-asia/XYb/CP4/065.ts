import { Card } from "../../../interfaces"
import Set from "../CP4"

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
			type: "holo",
			thirdParty: {
				cardmarket: 562744,
				tcgplayer: 605562,
			},
		},
	],
	rarity: "None",
	dexId: [66],
}

export default card
