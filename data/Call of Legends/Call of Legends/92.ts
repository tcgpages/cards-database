import { Card } from '../../../interfaces'
import Set from '../Call of Legends'

const card: Card = {
	name: {
		en: "Psychic Energy",
		fr: "Énergie Psy",
		de: "Psychoenergie"
	},

	illustrator: undefined,
	rarity: "Common",
	category: "Energy",
	set: Set,
	cameoDexIds: [196],
	stage: "Basic",
	energyType: "Normal",

	types: [
		"Psychic"
	],
	retreat: 0,
	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 88425,
				cardmarket: 279735
			},
		},
		{
			type: "holo",
			foil: "player-reward",
			stamp: ["player-rewards-program"],
			languages: ["en"],
			thirdParty: {
				tcgplayer: 145870
			},
		},
	],

}

export default card
