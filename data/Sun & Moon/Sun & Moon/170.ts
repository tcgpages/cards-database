import { Card } from '../../../interfaces'
import Set from '../Sun & Moon'

const card: Card = {
	name: {
		en: "Darkness Energy",
		de: "Finsternis-Energie"
	},

	illustrator: undefined,
	rarity: "Common",
	category: "Energy",
	set: Set,
	stage: "Basic",
	energyType: "Normal",

	thirdParty: {
		cardmarket: 295668
	},
	variants: [
		{
			type: "normal",
			languages: ["en"],
			thirdParty: { tcgplayer: 127383 }
		},
		{
			type: "reverse",
			languages: ["en"],
			thirdParty: { tcgplayer: 127383 }
		}
	]
}

export default card
