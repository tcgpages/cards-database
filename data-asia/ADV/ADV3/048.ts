import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "アブソル" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "わざわい" },
			cost: ["Darkness"],
		},
		{
			name: { ja: "サイドカウンター" },
			damage: "20+",
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784368,
				tcgplayer: 612983,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784368,
				tcgplayer: 612983,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [359],
}

export default card
