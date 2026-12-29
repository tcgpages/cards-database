import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ウリムー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "エサを さがすため はなを こすりあわせ じめんを ほっている。 たまに おんせんを ほりあてる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "アイスボール" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668804,
				tcgplayer: 608395,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668804 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668804,
				tcgplayer: 608476,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668804 },
		},
	],
	rarity: "Common",
	dexId: [220],
}

export default card
