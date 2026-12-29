import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "デリバード" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "しっぽで えさを つつんで はこぶ。 やまで そうなんした ひとに えさを わけあたえる しゅうせい。" },
	stage: "Basic",
	level: 26,

	attacks: [
		{
			name: { ja: "プレゼント" },
			cost: [],
			effect: { ja: "コインを1回投げオモテなら、自分の山札の好きなカードを1枚、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "アイスボール" },
			damage: 20,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Metal", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698610,
				tcgplayer: 606827,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698610,
				tcgplayer: 606827,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [225],
}

export default card
