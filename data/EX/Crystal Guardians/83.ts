import { Card } from '../../../interfaces'
import Set from '../Crystal Guardians'

const card: Card = {
	name: {
		en: "PokéNav",
		fr: "PokéNav",
		de: "PokéNav"
	},

	illustrator: "Katsura Tabata",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,
	trainerType: "Item",

	effect: {
		en: "Look at the top 3 cards of your deck, and choose a Basic Pokémon, Evolution card, or Energy card. Show it to your opponent and put it into your hand. Put the 2 other cards back on top of your deck in any order.",
		fr: "Regardez les 3 cartes du dessus de votre deck et choisissez un Pokémon de base, une carte Évolution ou une carte Énergie. Montrez-le (ou la) à votre adversaire et placez-le (ou la) dans votre main. Replacez les 2 autres cartes au dessus de votre deck dans n'importe quel ordre.",
		de: "Schau dir die obersten 3 Karten deines Decks an. Wähle aus den 3 Karten eine Basis-Pokémon-Karte, Evolutionskarte oder Energiekarte. Zeige sie deinem Gegner und nimm sie auf die Hand. Die anderen 2 Karten legst du in beliebiger Reihenfolge auf dein Deck."
	},

	thirdParty: {
		cardmarket: 277164
	},

	variants: [
		{
			thirdParty: { tcgplayer: 88245 },
			languages: ["en"],
			type: "normal"
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal"
		},
		{
			languages: ["en"],
			thirdParty: { tcgplayer: 88245 },
			type: "reverse",
			stamp: ["set-logo"]
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			stamp: ["set-logo"]
		}
	]
}

export default card
