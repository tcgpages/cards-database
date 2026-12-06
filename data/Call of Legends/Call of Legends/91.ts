import { Card } from '../../../interfaces'
import Set from '../Call of Legends'

const card: Card = {
	name: {
		en: "Lightning Energy",
		fr: "Énergie Électrique",
		de: "Elektroenergie"
	},

	illustrator: undefined,
	rarity: "Common",
	category: "Energy",
	set: Set,
	cameoDexIds: [181],
	stage: "Basic",
	energyType: "Normal",

	retreat: 0,
	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 86781,
				cardmarket: 279734
			},
		},
		{
			type: "holo",
			foil: "player-reward",
			stamp: ["player-rewards-program"],
			languages: ["en"],
			thirdParty: {
				tcgplayer: 149474
			},
		},
	],

}

export default card
