import { Card } from '../../../interfaces'
import Set from '../Delta Species'

const card: Card = {
	name: {
		en: "Weedle",
		fr: "Aspicot",
		de: "Hornliu"
	},

	illustrator: "Atsuko Nishida",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		13,
	],

	hp: 50,

	types: [
		"Grass",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "String Shot",
				fr: "Sécrétion",
				de: "String Shot"
			},
			effect: {
				en: "Flip a coin. If heads, the Defending Pokémon is now Paralyzed.",
				fr: "Lancez une pièce. Si c'est face, le Pokémon Défenseur est maintenant Paralysé.",
				de: "Flip a coin. If heads, the Defending Pokémon is now Paralyzed."
			},
			damage: 10,

		},
	],

	weaknesses: [
		{
			type: "Fire",
			value: "×2"
		},
	],


	retreat: 1,

	thirdParty: {
		cardmarket: 276850,
		tcgplayer: 90543
	},

	variants: [
		{
			type: "normal"
		},
		{
			type: "reverse",
			stamp: ["set-logo"],
			languages: ["en"],
			thirdParty: { tcgplayer: 90543 }
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			stamp: ["set-logo"]
		}
	]
}

export default card

