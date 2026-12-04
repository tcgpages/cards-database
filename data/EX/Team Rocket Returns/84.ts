import { Card } from '../../../interfaces'
import Set from '../Team Rocket Returns'

const card: Card = {
	name: {
		en: "Pokémon Retriever",
		de: "Pokémon Retriever*"
	},

	illustrator: "Katsura Tabata",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	cameoDexIds: [100],

	trainerType: "Rocket's Secret Machine",

	effect: {
		en: "Search your discard pile for Basic Pokémon and Evolution cards. You may either show 1 Basic Pokémon or Evolution card to your opponent and put it into your hand, or show a combination of 3 Basic Pokémon or Evolution cards to your opponent and shuffle them into your deck.",
		de: "Search your discard pile for Basic Pokémon and Evolution cards. You may either show 1 Basic Pokémon or Evolution card to your opponent and put it into your hand, or show a combination of 3 Basic Pokémon and Evolution cards to your opponent nd shuffle them into your deck."
	},


	variants: [
		{
			languages: ["en"],
			type: "normal",
			thirdParty: {
				tcgplayer: 88234,
				cardmarket: 276376
			},
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			thirdParty: {
				cardmarket: 276376
			},
		},
		{
			languages: ["en"],
			type: "reverse",
			stamp: ["set-logo"],
			thirdParty: {
				tcgplayer: 88234,
				cardmarket: 276376
			},
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "reverse",
			stamp: ["set-logo"],
			thirdParty: {
				cardmarket: 276376
			},
		},
		{
			languages: ["en"],
			type: "normal",
			stamp: ["takashi-yoneda"],
			thirdParty: {
				tcgplayer: 477566,
				cardmarket: 276376
			},
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			stamp: ["takashi-yoneda"],
			thirdParty: {
				cardmarket: 276376
			},
		},
		{
			languages: ["en"],
			type: "normal",
			stamp: ["miska-saari"],
			thirdParty: {
				tcgplayer: 477896,
				cardmarket: 276376
			},
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			stamp: ["miska-saari"],
			thirdParty: {
				cardmarket: 276376
			},
		},
		{
			languages: ["en"],
			type: "normal",
			stamp: ["jimmy-ballard"],
			thirdParty: {
				tcgplayer: 477895,
				cardmarket: 276376
			},
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			stamp: ["jimmy-ballard"],
			thirdParty: {
				cardmarket: 276376
			},
		},
	],

}

export default card
