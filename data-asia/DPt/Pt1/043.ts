import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ラルトス" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",
	level: 16,

	attacks: [
		{
			name: { ja: "みらいよち" },
			cost: [],
			effect: { ja: "自分または相手の山札のカードを上から5枚見て、好きな順番に入れ替えて、その山札の上にもどす。" },
		},
		{
			name: { ja: "さいみんはどう" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678630,
				tcgplayer: 607035,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678630,
				tcgplayer: 607035,
			},
		},
	],
	rarity: "Common",
	dexId: [280],
}

export default card
