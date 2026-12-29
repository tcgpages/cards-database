import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "ミニリュウ" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "りゅうのしずく" },
			cost: ["Water"],
			effect: { ja: "自分のポケモン1匹から、ダメージカウンターを2個とりのぞく。" },
		},
		{
			name: { ja: "しっぽでたたく" },
			damage: 10,
			cost: ["Lightning"],
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }, { type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784356,
				tcgplayer: 613011,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784356,
				tcgplayer: 613011,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [147],
}

export default card
