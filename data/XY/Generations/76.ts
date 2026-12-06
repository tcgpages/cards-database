import { Card } from '../../../interfaces'
import Set from '../Generations'

const card: Card = {
	name: {
		en: "Fire Energy",
		fr: "Énergie Fire de base",
		de: "Feuer-Energie"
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
			thirdParty: { tcgplayer: 113734 }
		},
		{
			type: "reverse",
			languages: ["en"],
			thirdParty: { tcgplayer: 113734 }
		}
	],

	thirdParty: {
		cardmarket: 288413,
		tcgplayer: 113734
	}
}

export default card
