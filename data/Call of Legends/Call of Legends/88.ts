import { Card } from '../../../interfaces'
import Set from '../Call of Legends'

const card: Card = {
	name: {
		en: "Grass Energy",
		fr: "Énergie Plante",
		de: "Pflanzenenergie"
	},

	illustrator: undefined,
	rarity: "Common",
	category: "Energy",
	set: Set,
	cameoDexIds: [251],
	stage: "Basic",
	energyType: "Normal",

	types: [
		"Grass"
	],
	retreat: 0,
	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 85880,
				cardmarket: 279731
			},
		},
		{
			type: "holo",
			stamp: ["player-rewards-program"],
			languages: ["en"],
			thirdParty: { cardmarket: 449588, tcgplayer: 149473 }
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "holo",
			stamp: ['player-rewards-program'],
			thirdParty: {
				cardmarket: 449588
			},
		},
	],

}

export default card
