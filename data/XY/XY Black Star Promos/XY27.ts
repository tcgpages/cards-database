import { Card } from '../../../interfaces'
import Set from '../XY Black Star Promos'

const card: Card = {
	name: {
		en: "Champions Festival",
		fr: "Festival des Champions",
	},

	illustrator: "Naoki Saito",
	rarity: "Promo",
	category: "Trainer",
	set: Set,

	cameoDexIds: [25, 54, 628, 656, 666, 673],

	effect: {
		fr: "Une seule fois pendant le tour de chaque joueur, si ce joueur a 6 Pokémon en jeu, il peut soigner 10 dégâts à chacun de ses Pokémon.",
		en: "Once during each player's turn, if that player has 6 Pokémon in play, he or she may heal 10 damage from each of his or her Pokémon."
	},

	trainerType: "Stadium",

	thirdParty: {
		cardmarket: 709547
	},
	variants: [
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2014"],
			thirdParty: { tcgplayer: 96390 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2014", "staff"],
			thirdParty: { tcgplayer: 96485 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2014", "top-thirty-two"],
			thirdParty: { tcgplayer: 96479 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2014", "top-sixteen"],
			thirdParty: { tcgplayer: 96480 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2014", "quarter-finalist"],
			thirdParty: { tcgplayer: 96481 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2014", "semi-finalist"],
			thirdParty: { tcgplayer: 96482 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2014", "finalist"],
			thirdParty: { tcgplayer: 96483 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2014", "champion"],
			thirdParty: { tcgplayer: 96484 }
		}
	]
}

export default card
