import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Fairy Energy",
		fr: "Énergie Fée",
		es: "Energía Hada",
		it: "Energia Folletto",
		pt: "Energia de Fada",
		de: "Feen-Energie"
	},
	types: ["Fairy"],

	rarity: "Common",
	category: "Energy",
	set: Set,
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			languages: ["en"],
			thirdParty: { tcgplayer: 124112 }
		},
		{
			type: "reverse",
			languages: ["en"],
			thirdParty: { tcgplayer: 124112 }
		}
	],

	thirdParty: {
		cardmarket: 293461,
		tcgplayer: 124112
	}
}

export default card
