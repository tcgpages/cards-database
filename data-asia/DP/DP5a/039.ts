import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "クサイハナ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ナゾノクサ" },
	level: 24,

	attacks: [
		{
			name: { ja: "たそがれる" },
			cost: [],
			effect: { ja: "自分のダメージカウンターを2個とり、自分をねむりにする。" },
		},
		{
			name: { ja: "くさいミツ" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくとこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698488,
				tcgplayer: 606902,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698488,
				tcgplayer: 606902,
			},
		},
	],
	rarity: "Common",
	dexId: [44],
}

export default card
