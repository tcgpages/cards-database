import { Card } from '../../../interfaces'
import Set from '../Neo Genesis'

const card: Card = {
	name: {
		en: "New Pokédex",
		fr: "Nouveau Pokédex",
		de: "Neuer Pokedex"
	},

	illustrator: "Keiji Kinebuchi",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		en: "Shuffle your deck. Then, look at up to 5 cards from the top of your deck and rearrange them as you like.",
		fr: "Mélangez votre deck. Ensuite, regardez jusqu'à 5 cartes du dessus de votre deck et ordonnez-les comme bon vous semble.",
		de: "Mische dein Deck. Schaue dir dann bis zu fünf der obersten Karten deines Decks an und und lege sie in einer beliebigen Reihenfolge wieder auf dein Deck zurück."
	},


	variants: [
		{
			languages: ["en"],
			type: "normal",
			thirdParty: {
				tcgplayer: 87690,
				cardmarket: 274495
			}
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			thirdParty: {
				cardmarket: 274495
			}
		},
		{
			languages: ["en"],
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				tcgplayer: 87690,
				cardmarket: 274495
			}
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 274495
			}
		}
	]
}

export default card
