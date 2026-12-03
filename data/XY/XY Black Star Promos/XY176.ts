import { Card } from '../../../interfaces'
import Set from '../XY Black Star Promos'

const card: Card = {
	name: {
		en: "Champions Festival",
		fr: "Festival des Champions"
	},

	illustrator: "Naoki Saito",
	rarity: "Promo",
	category: "Trainer",
	set: Set,

	cameoDexIds: [1, 4, 7, 25, 54, 98, 278, 334],

	trainerType: "Stadium",

	effect: {
		en: "Once during each player's turn, if that player has 6 Pokémon in play, he or she may heal 10 damage from each of his or her Pokémon. This card stays in play when you play it. Discard this card if another Stadium card comes into play. If another card with the same name is in play, you can't play this card.",
	},

	thirdParty: {
		cardmarket: 281314
	},
	variants: [
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2016"],
			thirdParty: { tcgplayer: 199330 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2016", "staff"],
			thirdParty: { tcgplayer: 199329 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2016", "top-thirty-two"],
			thirdParty: { tcgplayer: 199328 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2016", "top-sixteen"],
			thirdParty: { tcgplayer: 199327 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2016", "quarter-finalist"],
			thirdParty: { tcgplayer: 199325 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2016", "semi-finalist"],
			thirdParty: { tcgplayer: 199324 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2016", "finalist"],
			thirdParty: { tcgplayer: 199322 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2016", "champion"],
			thirdParty: { tcgplayer: 199321 }
		}
	]
}

export default card
