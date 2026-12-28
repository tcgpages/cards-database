import { Card } from '../../../interfaces'
import Set from '../Diamond & Pearl'

const card: Card = {
	name: {
		en: "Chimchar",
		fr: "Ouisticram",
		es: "Chimchar",
		de: "Panflam"
	},

	illustrator: "Ken Sugimori",
	rarity: "Common",
	category: "Pokemon",
	set: Set,

	dexId: [
		390,
	],

	hp: 50,

	types: [
		"Fire",
	],

	stage: "Basic",

	attacks: [
		{

			name: {
				en: "Scratch",
				fr: "Griffe",
				de: "Kratzer"
			},

			damage: 10,

		},
		{
			cost: [
				"Fire",
				"Colorless",
			],
			name: {
				en: "Ember",
				fr: "Flammèche",
				de: "Glut"
			},
			effect: {
				en: "Flip a coin. If tails, discard a Fire Energy attached to Chimchar.",
				fr: "Lancez une pièce. Si c'est pile, défaussez une Énergie Fire attachée à Ouisticram.",
				de: "Wirf 1 Münze. Bei „Zahl“ lege eine {R}-Energie, die an Panflam angelegt ist, auf deinen Ablagestapel."
			},
			damage: 30,

		},
	],

	weaknesses: [
		{
			type: "Water",
			value: "+10"
		},
	],

	retreat: 1,

	description: {
		en: "It agilely scales sheer cliffs to live atop craggy mountains. Its fire is put out when it sleeps.",
		fr: "Il escalade prestement les falaises escarpées et vit sur les sommets. Sa flamme s'éteint quand il dort.",
		de: "Es klettert behände steile Felsen hinauf, um auf Bergen zu leben. Sein Feuer ist aus, wenn es schläft."
	},

	thirdParty: {
		cardmarket: 277575,
		tcgplayer: 84282
	},

	variants: [
		{
			type: "normal",
		},
		{
			type: "reverse"
		},
		{
			type: "normal",
			size: "jumbo",
			stamp: ["25th-celebration"],
			languages: ["en"],
			thirdParty: { tcgplayer: 231454 }
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "normal",
			size: "jumbo",
			stamp: ["25th-celebration"]
		},
		{
			type: "reverse",
			stamp: ["set-logo"],
			languages: ["en"],
			thirdParty: { tcgplayer: 155602 }
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "reverse",
			stamp: ["set-logo"]
		},
		{
			type: "holo",
			foil: "cosmos",
			languages: ["en"],
			thirdParty: { tcgplayer: 153231 }
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "holo",
			foil: "cosmos"
		},
		{
			type: "normal",
			stamp: ["pokemon-day"]
		},
	]
}

export default card
