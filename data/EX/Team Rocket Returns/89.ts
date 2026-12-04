import { Card } from '../../../interfaces'
import Set from '../Team Rocket Returns'

const card: Card = {
	name: {
		en: "Rocket's Poké Ball",
		de: "Rocket's Poké Ball*"
	},

	illustrator: "Ryo Ueda",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,
	trainerType: "Item",

	effect: {
		en: "Search your deck for a Pokémon with Dark in its name, show it to your opponent, and put it into your hand. Shuffle your deck afterward.",
		de: "Search your deck for a Pokémon with Dark in its name, show it to your opponent, and put it into your hand. Shuffle your deck afterward."
	},


	variants: [
		{
			languages: ["en"],
			type: "reverse",
			stamp: ["set-logo"],
			thirdParty: {
				tcgplayer: 88784,
				cardmarket: 276381
			},
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "reverse",
			stamp: ["set-logo"],
			thirdParty: {
				cardmarket: 276381
			},
		},
		{
			languages: ["en"],
			type: "normal",
			thirdParty: {
				tcgplayer: 88784,
				cardmarket: 276381
			},
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			thirdParty: {
				cardmarket: 276381
			},
		},
	],

}

export default card

