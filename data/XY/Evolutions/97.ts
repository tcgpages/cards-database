import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Darkness Energy",
		fr: "Énergie Obscurité",
		es: "Energía Oscura",
		it: "Energia Oscurità",
		pt: "Energia de Escuridão",
		de: "Finsternis-Energie"
	},

	rarity: "Common",
	category: "Energy",
	set: Set,
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			languages: ["en"],
			thirdParty: { tcgplayer: 124110 }
		},
		{
			type: "reverse",
			languages: ["en"],
			thirdParty: { tcgplayer: 124110 }
		}
	],

	thirdParty: {
		cardmarket: 293459,
		tcgplayer: 124110
	}
}

export default card
