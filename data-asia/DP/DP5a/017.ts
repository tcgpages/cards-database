import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ニョロモ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 40,
	types: ["Water"],

	description: { ja: "ないぞうが すけて みえるほど ひふが うすい。はえたばかりの あしは あるくことが にがて。" },
	stage: "Basic",
	level: 5,

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ぐるぐる" },
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。ウラなら、相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698465,
				tcgplayer: 606920,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698465 },
		},
	],
	rarity: "Common",
	dexId: [60],
}

export default card
