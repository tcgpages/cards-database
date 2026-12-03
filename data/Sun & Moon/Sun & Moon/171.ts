import { Card } from '../../../interfaces'
import Set from '../Sun & Moon'

const card: Card = {
	name: {
		en: "Metal Energy",
		de: "Metall-Energie"
	},

	illustrator: undefined,
	rarity: "Common",
	category: "Energy",
	set: Set,
	stage: "Basic",
	energyType: "Normal",

	thirdParty: {
		cardmarket: 295476
	},
	variants: [
		{
			type: "normal",
			languages: ["en"],
			thirdParty: { tcgplayer: 127387 }
		},
		{
			type: "reverse",
			languages: ["en"],
			thirdParty: { tcgplayer: 127387 }
		}
	]
}

export default card
