import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ニドリーナ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "おんこうで やさしい せいかく。 ツノのそだちも おそいため このんで たたかおうとはしない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニドラン♀" },

	attacks: [
		{
			name: { ja: "クイックアタック" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
		{
			name: { ja: "しっぽでたたく" },
			damage: 50,
			cost: ["Psychic", "Colorless", "Colorless"],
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
				cardmarket: 668817,
				tcgplayer: 608408,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668817 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668817 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668817 },
		},
	],
	rarity: "Uncommon",
	dexId: [30],
}

export default card
