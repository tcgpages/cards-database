import { Card } from '../../../interfaces'
import Set from '../Crystal Guardians'

const card: Card = {
	name: {
		en: "Double Full Heal",
		fr: "Double guérison totale",
		de: "Doppel Hyperheiler"
	},

	illustrator: "Ryo Ueda",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,
	trainerType: "Item",

	effect: {
		en: "Remove all Special Conditions from each of your Active Pokémon.",
		fr: "Retirez à chacun de vos Pokémon Actifs tous leurs États Spéciaux.",
		de: "Alle Speziellen Zustände auf allen deinen Aktiven Pokémon verlieren ihre Wirkung."
	},

	thirdParty: {
		cardmarket: 277158,
		tcgplayer: 84889
	},

	variants: [
		{
			type: "normal"
		},
		{
			type: "reverse",
			stamp: ["set-logo"],
			languages: ["en"],
			thirdParty: { tcgplayer: 84889 }
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			stamp: ["set-logo"]
		}
	]
}

export default card
