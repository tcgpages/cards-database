import { Card } from '../../../interfaces'
import Set from '../Generations'

const card: Card = {
	name: {
		en: "Darkness Energy",
		fr: "Énergie Darkness de base",
		de: "Finsternis-Energie"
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
			thirdParty: { tcgplayer: 113739 }
		},
		{
			type: "reverse",
			languages: ["en"],
			thirdParty: { tcgplayer: 113739 }
		}
	],

	thirdParty: {
		cardmarket: 288418,
		tcgplayer: 113739
	}
}

export default card
