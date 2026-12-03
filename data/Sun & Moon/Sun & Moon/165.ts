import { Card } from '../../../interfaces'
import Set from '../Sun & Moon'

const card: Card = {
	name: {
		en: "Fire Energy",
		de: "Feuer-Energie"
	},

	illustrator: undefined,
	rarity: "Common",
	category: "Energy",
	set: Set,
	stage: "Basic",
	energyType: "Normal",

	thirdParty: {
		cardmarket: 295671
	},
	variants: [
		{
			type: "normal",
			languages: ["en"],
			thirdParty: { tcgplayer: 127382 }
		},
		{
			type: "reverse",
			languages: ["en"],
			thirdParty: { tcgplayer: 127382 }
		}
	]
}

export default card
