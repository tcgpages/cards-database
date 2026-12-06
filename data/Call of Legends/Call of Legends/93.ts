import { Card } from '../../../interfaces'
import Set from '../Call of Legends'

const card: Card = {
	name: {
		en: "Fighting Energy",
		fr: "Énergie Combat",
		de: "Kampfenergie"
	},

	illustrator: undefined,
	rarity: "Common",
	category: "Energy",
	set: Set,
	cameoDexIds: [185],
	stage: "Basic",
	energyType: "Normal",

	types: [
		"Fighting"
	],
	retreat: 0,
	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 85445,
				cardmarket: 279736
			},
		},
		{
			type: "holo",
			foil: "player-reward",
			stamp: ["player-rewards-program"],
			languages: ["en"],
			thirdParty: {
				tcgplayer: 149471
			},
		},
	],

}

export default card
