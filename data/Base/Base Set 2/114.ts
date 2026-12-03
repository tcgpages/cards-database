import { Card } from '../../../interfaces'
import Set from '../Base Set 2'

const card: Card = {
	name: {
		en: "Pokémon Center",
	},

	illustrator: "Keiji Kinebuchi",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		en: "Remove all damage counters from all of your own Pokémon with damage counters on them, then discard all Energy cards attached to those Pokémon.",
	},


	variants: [
		{
			type: "normal",
			languages: ["en"],
			thirdParty: { cardmarket: 274037, tcgplayer: 106359 }
		},
		{
			type: "normal",
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			thirdParty: { cardmarket: 274037 }
		}
	]
}

export default card
