import { Card } from '../../../interfaces'
import Set from '../BW Black Star Promos'

const card: Card = {
	name: {
		en: "Tropical Beach",
		fr: "Plage Tropicale",
	},
	illustrator: undefined,
	rarity: "Common",
	category: "Trainer",

	set: Set,

	cameoDexIds: [25, 54, 511, 513, 515],

	effect: {
		en: "Once during each player's turn, that player may draw cards until he or she has 7 cards in his or her hand. If he or she does, that player's turn ends. This card stays in play when you play it. Discard this card if another Stadium card comes into play. If another card with the same name is in play, you can't play this card.",
		fr: "Une seule fois pendant le tour de chaque joueur, ce joueur peut piocher des cartes jusqu'à ce qu'il ait 7 cartes dans sa main. Dans ce cas, son tour est terminé.",
	},
	trainerType: "Stadium",
	variants: [
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2012"],
			thirdParty: { tcgplayer: 90049 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2012", "staff"],
			thirdParty: { tcgplayer: 96880 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2012", "top-thirty-two"],
			thirdParty: { tcgplayer: 96875 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2012", "top-sixteen"],
			thirdParty: { tcgplayer: 96876 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2012", "quarter-finalist"],
			thirdParty: { tcgplayer: 96877 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2012", "semi-finalist"],
			thirdParty: { tcgplayer: 96878 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2012", "finalist"],
			thirdParty: { tcgplayer: 96879 }
		}
	]

}

export default card
