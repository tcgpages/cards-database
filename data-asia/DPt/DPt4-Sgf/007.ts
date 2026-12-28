import { Card } from "../../../interfaces"
import Set from "../DPt4-Sgf"

const card: Card = {
	set: Set,
	name: { ja: "ギャロップ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "ぜんりょくで かけぬけるとき もえる たてがみが きらめいて よりいっそう うつくしく みえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポニータ" },
	level: 45,

	attacks: [
		{
			name: { ja: "やきこがす" },
			damage: 10,
			cost: ["Fire"],
			effect: { ja: "相手をやけどにする。" },
		},
		{
			name: { ja: "ほのお" },
			damage: 40,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675988 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675988,
				tcgplayer: 609392,
			},
		},
	],
	rarity: "None",
	dexId: [78],
}

export default card
