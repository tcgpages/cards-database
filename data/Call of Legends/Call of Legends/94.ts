import { Card } from '../../../interfaces'
import Set from '../Call of Legends'

const card: Card = {
	name: {
		en: "Darkness Energy",
		fr: "Énergie Obscurité",
		de: "Finsternis-Energie"
	},

	illustrator: undefined,
	rarity: "Common",
	category: "Energy",
	set: Set,
	cameoDexIds: [197],
	stage: "Basic",
	energyType: "Normal",

	types: [
		"Darkness"
	],
	retreat: 0,
	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 84678,
				cardmarket: 279729
			},
		},
		{
			type: "holo",
			foil: "player-reward",
			stamp: ["player-rewards-program"],
			languages: ["en"],
			thirdParty: {
				tcgplayer: 149470
			},
		},
	],

}

export default card
