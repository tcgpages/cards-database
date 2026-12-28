import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ニドリーノ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "おこりっぽい せいかくで こうふんすると ツノを つきさし もうどくを ながしこんでくる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニドラン♂" },

	attacks: [
		{
			name: { ja: "つのでつく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "とびかかる" },
			damage: 80,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668820,
				tcgplayer: 608411,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668820 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668820 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668820 },
		},
	],
	rarity: "Uncommon",
	dexId: [33],
}

export default card
