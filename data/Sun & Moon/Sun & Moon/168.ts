import { Card } from '../../../interfaces'
import Set from '../Sun & Moon'

const card: Card = {
	name: {
		en: "Psychic Energy",
		de: "Psycho-Energie"
	},

	illustrator: undefined,
	rarity: "Common",
	category: "Energy",
	set: Set,
	stage: "Basic",
	energyType: "Normal",

	thirdParty: {
		cardmarket: 295475
	},
	variants: [
		{
			type: "normal",
			languages: ["en"],
			thirdParty: { tcgplayer: 127388 }
		},
		{
			type: "reverse",
			languages: ["en"],
			thirdParty: { tcgplayer: 127388 }
		}
	]
}

export default card
