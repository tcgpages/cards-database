import { Card } from '../../../interfaces'
import Set from '../Delta Species'

const card: Card = {
	name: {
		en: "Switch",
		fr: "Échange",
		de: "Tausch"
	},

	illustrator: "Hiromichi Sugiyama",
	rarity: "Common",
	category: "Trainer",
	set: Set,
	cameoDexIds: [74, 255],
	trainerType: "Item",

	effect: {
		en: "Switch 1 of your Active Pokémon with 1 of your Benched Pokémon.",
		fr: "Échangez 1 de vos Pokémon Actifs avec 1 de vos Pokémon de Banc.",
		de: "Switch 1 of your Active Pokémon with 1 of your Benched Pokémon."
	},

	thirdParty: {
		cardmarket: 276865,
		tcgplayer: 89713
	},

	variants: [
		{
			type: "normal"
		},
		{
			type: "reverse",
			stamp: ["set-logo"],
			languages: ["en"],
			thirdParty: { tcgplayer: 89713 }
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			stamp: ["set-logo"]
		},
		{
			type: "normal",
			stamp: ["jason-klaczynski"],
			languages: ["en"],
			thirdParty: { tcgplayer: 477971 }
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			stamp: ["jason-klaczynski"]
		},
	]
}

export default card
