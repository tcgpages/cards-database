import { Card } from '../../../interfaces'
import Set from '../Call of Legends'

const card: Card = {
	name: {
		en: "Metal Energy",
		fr: "Énergie Métal",
		de: "Metall-Energie"
	},

	illustrator: undefined,
	rarity: "Common",
	category: "Energy",
	set: Set,
	cameoDexIds: [208],
	stage: "Basic",
	energyType: "Normal",

	types: [
		"Metal"
	],
	retreat: 0,
	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 87351,
				cardmarket: 279730
			},
		},
		{
			type: "holo",
			foil: "player-reward",
			stamp: ["player-rewards-program"],
			languages: ["en"],
			thirdParty: {
				tcgplayer: 149475
			},
		},
	],

}

export default card
