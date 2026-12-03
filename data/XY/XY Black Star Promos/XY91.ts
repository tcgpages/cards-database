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

	cameoDexIds: [25, 54, 78, 493, 580, 581],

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
			stamp: ["worlds-2015"],
			thirdParty: { tcgplayer: 199311 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2015", "staff"],
			thirdParty: { tcgplayer: 199312 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2015", "top-thirty-two"],
			thirdParty: { tcgplayer: 199314 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2015", "top-sixteen"],
			thirdParty: { tcgplayer: 199315 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2015", "quarter-finalist"],
			thirdParty: { tcgplayer: 199317 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2015", "semi-finalist"],
			thirdParty: { tcgplayer: 199318 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2015", "finalist"],
			thirdParty: { tcgplayer: 199319 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2015", "champion"],
			thirdParty: { tcgplayer: 199320 }
		}
	]
}

export default card
