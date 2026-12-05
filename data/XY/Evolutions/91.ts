import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Grass Energy",
		fr: "Énergie Plante",
		es: "Energía Planta",
		it: "Energia Erba",
		pt: "Energia de Grama",
		de: "Pflanze-Energie"
	},

	rarity: "Common",
	category: "Energy",
	set: Set,
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			languages: ["en"],
			thirdParty: { tcgplayer: 124104 }
		},
		{
			type: "reverse",
			languages: ["en"],
			thirdParty: { tcgplayer: 124104 }
		}
	],

	thirdParty: {
		cardmarket: 293453,
		tcgplayer: 124104
	}
}

export default card
