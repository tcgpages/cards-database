import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ハッサム" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "ハネを つかっても とべないが こうそくで はばたかせることで たいおんを ちょうせい できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ストライク" },

	attacks: [
		{
			name: { ja: "いあいぎり" },
			damage: 50,
			cost: ["Metal", "Colorless"],
		},
		{
			name: { ja: "メタルクロー" },
			damage: 80,
			cost: ["Metal", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669050,
				tcgplayer: 608842,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 669050 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669050 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669050 },
		},
	],
	rarity: "Holo Rare",
	dexId: [212],
}

export default card
