import { Card } from '../../../interfaces'
import Set from '../Delta Species'

const card: Card = {
	name: {
		en: "Larvitar δ",
		fr: "Embrylex δ",
		de: "Larvitar δ"
	},

	illustrator: "Hajime Kusajima",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		246,
	],

	hp: 50,

	types: [
		"Fire",
	],

	stage: "Basic",

	attacks: [
		{
			cost: [
				"Colorless",
			],
			name: {
				en: "Bite",
				fr: "Morsure",
				de: "Bite"
			},

			damage: 10,

		},
		{
			name: {
				en: "Rising Lunge",
				fr: "Botte secrète",
				de: "Rising Lunge"
			},

			effect: {
				en: "Flip a coin. If heads, this attack does 20 damage plus 10 more damage.",
				fr: "Lancez une pièce. Si c'est face, cette attaque inflige 20 dégâts plus 10 dégâts supplémentaires.",
				de: "Flip a coin. If heads, this attack does 20 damage plus 10 more damage."
			},

			damage: "20+",
			cost: ["Fire", "Colorless"]
		},
	],

	weaknesses: [
		{
			type: "Grass",
			value: "×2"
		},
	],


	retreat: 1,

	thirdParty: {
		cardmarket: 276836
	},

	variants: [
		{
			thirdParty: { tcgplayer: 86646 },
			languages: ["en"],
			type: "normal"
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal"
		},
		{
			languages: ["en"],
			thirdParty: { tcgplayer: 637079 },
			type: "normal",
			stamp: ["set-logo"]
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			stamp: ["set-logo"]
		},
	]
}

export default card
