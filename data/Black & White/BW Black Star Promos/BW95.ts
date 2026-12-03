import { Card } from '../../../interfaces'
import Set from '../BW Black Star Promos'

const card: Card = {
	name: {
		en: "Champions Festival",
		fr: "Festival des Champions",
	},
	illustrator: "Naoki Saito",
	rarity: "Common",
	category: "Trainer",

	set: Set,

	cameoDexIds: [25, 54, 320, 399, 501],

	effect: {
		en: "Once during each player's turn, if that player has 6 Pokémon in play, he or she may heal 10 damage from each of his or her Pokémon. This card stays in play when you play it. Discard this card if another Stadium card comes into play. If another card with the same name is in play, you can't play this card.",
		fr: "Une seule fois pendant le tour de chaque joueur, si ce joueur a 6 Pokémon en jeu, il peut soigner 10 dégâts à chacun de ses Pokémon.",
	},
	trainerType: "Stadium",
	variants: [
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2013"],
			thirdParty: { tcgplayer: 84162 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2013", "staff"],
			thirdParty: { tcgplayer: 96572 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2013", "top-thirty-two"],
			thirdParty: { tcgplayer: 96567 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2013", "top-sixteen"],
			thirdParty: { tcgplayer: 96568 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2013", "quarter-finalist"],
			thirdParty: { tcgplayer: 96569 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2013", "semi-finalist"],
			thirdParty: { tcgplayer: 96570 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2013", "finalist"],
			thirdParty: { tcgplayer: 96571 }
		},
		{
			type: "normal",
			languages: ["en"],
			stamp: ["worlds-2013", "champion"],
			thirdParty: { tcgplayer: 97089 }
		}
	]

}

export default card
