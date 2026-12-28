import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ヨマワル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "かげぼうし" },
			cost: ["Psychic"],
			effect: { ja: "相手にダメージカウンターを1個のせる。のせるとき、すでに相手にダメージカウンターがのっているなら、さらに1個のせる。" },
		},
		{
			name: { ja: "おにび" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "+10" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690597,
				tcgplayer: 608144,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690597,
				tcgplayer: 608144,
			},
		},
	],
	rarity: "Common",
	dexId: [355],
}

export default card
