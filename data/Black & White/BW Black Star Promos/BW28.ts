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

	cameoDexIds: [54, 495, 498, 501],

	effect: {
		en: "Once during each player's turn, that player may draw cards until he or she has 7 cards in his or her hand. If he or she does, that player's turn ends. This card stays in play when you play it. Discard this card if another Stadium card comes into play. If another card with the same name is in play, you can't play this card.",
		fr: "Une seule fois pendant le tour de chaque joueur, ce joueur peut piocher des cartes jusqu'à ce qu'il ait 7 cartes dans sa main. Dans ce cas, son tour est terminé.",
	},
	trainerType: "Stadium",
	variants: [
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2011"],
			thirdParty: { tcgplayer: 90048 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2011", "staff"],
			thirdParty: { tcgplayer: 96874 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2011", "top-thirty-two"],
			thirdParty: { tcgplayer: 96869 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2011", "top-sixteen"],
			thirdParty: { tcgplayer: 96870 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2011", "quarter-finalist"],
			thirdParty: { tcgplayer: 96871 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2011", "semi-finalist"],
			thirdParty: { tcgplayer: 96872 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2011", "finalist"],
			thirdParty: { tcgplayer: 96873 }
		}
	]

}

export default card
