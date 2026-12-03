import { Card } from '../../../interfaces'
import Set from '../Sun & Moon'

const card: Card = {
	name: {
		en: "Fairy Energy",
		de: "Feen-Energie"
	},

	illustrator: undefined,
	rarity: "Common",
	category: "Energy",
	types: ["Fairy"],

	set: Set,
	stage: "Basic",
	energyType: "Normal",

	thirdParty: {
		cardmarket: 295669
	},
	variants: [
		{
			type: "normal",
			languages: ["en"],
			thirdParty: { tcgplayer: 127384 }
		},
		{
			type: "reverse",
			languages: ["en"],
			thirdParty: { tcgplayer: 127384 }
		}
	]
}

export default card
