import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "コロトック" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "なくときは ナイフのような うでを むねの まえで こうささせる。 そっきょうで メロディを つくる。" },
	stage: "Stage1",
	evolveFrom: { ja: "コロボーシ" },
	level: 38,

	attacks: [
		{
			name: { ja: "いたいえんそう" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "きょうそうきょく" },
			damage: "40+",
			cost: ["Grass", "Grass"],
			effect: { ja: "自分の場の「コロボーシ」「コロトック」の数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699009,
				tcgplayer: 605821,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699009,
				tcgplayer: 605821,
			},
		},
	],
	rarity: "Rare",
	dexId: [402],
}

export default card
