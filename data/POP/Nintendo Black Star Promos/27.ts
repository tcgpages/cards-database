import { Card } from '../../../interfaces'
import Set from '../Nintendo Black Star Promos'

const card: Card = {
	name: {
		en: "Tropical Tidal Wave",
		fr: "Raz-de-marée tropical"
	},
	illustrator: undefined,
	rarity: "Common",
	category: "Trainer",

	set: Set,

	cameoDexIds: [25, 54, 222, 278],

	trainerType: "Item",

	variants: [
		{
			type: 'normal',
			stamp: ['worlds-2005'],
			thirdParty: {
				tcgplayer: 90050
			}
		},
		{
			type: 'normal',
			stamp: ['worlds-2005', 'staff'],
			languages: ['en'],
			thirdParty: { tcgplayer: 224551 }
		},
		{
			languages: ['fr', 'es', 'es-mx', 'it', 'pt', 'pt-br', 'pt-pt', 'de', 'nl', 'pl', 'ru'],
			type: 'normal',
			stamp: ['worlds-2005', 'staff'],
		},
		{
			type: 'normal',
			stamp: ['worlds-2005', 'finalist'],
			languages: ['en'],
			thirdParty: { tcgplayer: 224548 }
		},
		{
			languages: ['fr', 'es', 'es-mx', 'it', 'pt', 'pt-br', 'pt-pt', 'de', 'nl', 'pl', 'ru'],
			type: 'normal',
			stamp: ['worlds-2005', 'finalist'],
		},
		{
			type: 'normal',
			stamp: ['worlds-2005', 'quarter-finalist'],
			languages: ['en'],
			thirdParty: { tcgplayer: 224549 }
		},
		{
			languages: ['fr', 'es', 'es-mx', 'it', 'pt', 'pt-br', 'pt-pt', 'de', 'nl', 'pl', 'ru'],
			type: 'normal',
			stamp: ['worlds-2005', 'quarter-finalist'],
		},
		{
			type: 'normal',
			stamp: ['worlds-2005', 'semi-finalist'],
			languages: ['en'],
			thirdParty: { tcgplayer: 224550 }
		},
		{
			languages: ['fr', 'es', 'es-mx', 'it', 'pt', 'pt-br', 'pt-pt', 'de', 'nl', 'pl', 'ru'],
			type: 'normal',
			stamp: ['worlds-2005', 'semi-finalist'],
		},
		{
			type: 'normal',
			stamp: ['worlds-2005', 'top-sixteen'],
			languages: ['en'],
			thirdParty: { tcgplayer: 224552 }
		},
		{
			languages: ['fr', 'es', 'es-mx', 'it', 'pt', 'pt-br', 'pt-pt', 'de', 'nl', 'pl', 'ru'],
			type: 'normal',
			stamp: ['worlds-2005', 'top-sixteen'],
		},
		{
			type: 'normal',
			stamp: ['worlds-2005', 'top-thirty-two'],
			languages: ['en'],
			thirdParty: { tcgplayer: 224547 }
		},
		{
			languages: ['fr', 'es', 'es-mx', 'it', 'pt', 'pt-br', 'pt-pt', 'de', 'nl', 'pl', 'ru'],
			type: 'normal',
			stamp: ['worlds-2005', 'top-thirty-two'],
		}
	]

}

export default card
