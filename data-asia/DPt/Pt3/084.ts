import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ガバイト" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "フカマル" },
	level: 36,

	attacks: [
		{
			name: { ja: "いやしのウロコ" },
			cost: [],
			effect: { ja: "自分のポケモン全員から、ダメージカウンターをそれぞれ1個ずつとる。" },
		},
		{
			name: { ja: "すなじごく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677635,
				tcgplayer: 607450,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677635 },
		},
	],
	rarity: "Uncommon",
	dexId: [444],
}

export default card
