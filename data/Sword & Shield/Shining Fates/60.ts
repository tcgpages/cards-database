import { Card } from '../../../interfaces'
import Set from '../Shining Fates'

const card: Card = {
	set: Set,

	name: {
		fr: "Recherches Professorales (Professeure Keteleeria)",
		en: "Professor's Research (Professor Juniper)",
		es: "Investigación de Profesores",
		it: "Ricerca Accademica",
		pt: "Pesquisa de Professores",
		de: "Forschung des Professors"
	},

	illustrator: "Hideki Ishikawa",
	rarity: "Rare",
	category: "Trainer",

	effect: {
		fr: "Défaussez votre main, puis piochez 7 cartes.",
		en: "Discard your hand and draw 7 cards.",
		es: "Descarta las cartas de tu mano y roba 7 cartas.",
		it: "Scarta le carte che hai in mano e pesca sette carte.",
		pt: "Descarte a sua mão e compre 7 cartas.",
		de: "Lege deine Handkarten auf deinen Ablagestapel und ziehe 7 Karten. Du kannst während deines Zuges nur 1 Unterstützerkarte spielen."
	},

	trainerType: "Supporter",
	regulationMark: "D",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 539323,
				tcgplayer: 232545
			}
		},
		{
			type: 'holo',
			foil: 'cosmos',
			languages: ['en'],
			thirdParty: { cardmarket: 659583, tcgplayer: 276703 }
		},
		{
			languages: ['fr', 'es', 'es-mx', 'it', 'pt', 'pt-br', 'pt-pt', 'de', 'nl', 'pl', 'ru'],
			type: 'holo',
			foil: 'cosmos',
			thirdParty: {
				cardmarket: 659583
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 539323,
				tcgplayer: 232545
			}
		},
		{
			type: 'holo',
			stamp: ['player-rewards-program'],
			languages: ['en'],
			thirdParty: { tcgplayer: 476103 }
		},
		{
			type: 'normal',
			stamp: ['player-rewards-program'],
			languages: ['en'],
			thirdParty: { tcgplayer: 476103 }
		},
	],
}

export default card
