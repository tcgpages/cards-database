import { Card } from '../../../interfaces'
import Set from '../Generations'

const card: Card = {
	name: {
		en: "Psychic Energy",
		fr: "Énergie Psychic de base",
		de: "Psycho-Energie"
	},

	illustrator: undefined,
	rarity: "Common",
	category: "Energy",
	set: Set,
	stage: "Basic",
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			languages: ["en"],
			thirdParty: { tcgplayer: 113737 }
		},
		{
			type: "reverse",
			languages: ["en"],
			thirdParty: { tcgplayer: 113737 }
		}
	],

	thirdParty: {
		cardmarket: 288416,
		tcgplayer: 113737
	}
}

export default card
