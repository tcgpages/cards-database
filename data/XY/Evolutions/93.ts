import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Water Energy",
		fr: "Énergie Eau",
		es: "Energía Agua",
		it: "Energia Acqua",
		pt: "Energia de Água",
		de: "Wasser-Energie"
	},

	rarity: "Common",
	category: "Energy",
	set: Set,
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			languages: ["en"],
			thirdParty: { tcgplayer: 124106 }
		},
		{
			type: "reverse",
			languages: ["en"],
			thirdParty: { tcgplayer: 124106 }
		}
	],

	thirdParty: {
		cardmarket: 293455,
		tcgplayer: 124106
	}
}

export default card
