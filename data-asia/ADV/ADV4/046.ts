import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "イシツブテ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 40,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ワンツーパンチ" },
			damage: "10+",
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784248,
				tcgplayer: 612823,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784248,
				tcgplayer: 612823,
			},
		},
	],
	rarity: "Common",
	dexId: [74],
}

export default card
