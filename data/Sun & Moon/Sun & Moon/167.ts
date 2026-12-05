import { Card } from '../../../interfaces'
import Set from '../Sun & Moon'

const card: Card = {
	name: {
		en: "Lightning Energy",
		de: "Elektro-Energie"
	},

	illustrator: undefined,
	rarity: "Common",
	category: "Energy",
	set: Set,
	stage: "Basic",
	energyType: "Normal",

	thirdParty: {
		cardmarket: 295673
	},
	variants: [
		{
			type: "normal",
			languages: ["en"],
			thirdParty: { tcgplayer: 127386 }
		},
		{
			type: "reverse",
			languages: ["en"],
			thirdParty: { tcgplayer: 127386 }
		}
	]
}

export default card
