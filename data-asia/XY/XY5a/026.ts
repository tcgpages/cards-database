import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ニドリーナ" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "子供に エサを 分け与えるとき 親が かみくだき やわらかくした エサを 吐き戻して 与える。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニドラン♀" },

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "かいりき" },
			damage: 60,
			cost: ["Psychic", "Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563860,
				tcgplayer: 603686,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563860,
				tcgplayer: 603686,
			},
		},
	],
	rarity: "Common",
	dexId: [30],
}

export default card
