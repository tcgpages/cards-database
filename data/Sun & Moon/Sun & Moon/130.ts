import { Card } from '../../../interfaces'
import Set from '../Sun & Moon'

const card: Card = {
	name: {
		en: "Repel",
		fr: "Repousse",
		es: "Repelente",
		it: "Repellente",
		pt: "Repelente",
		de: "Schutz"
	},

	illustrator: "Yoshinobu Saito",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	effect: {
		fr: "Votre adversaire échange son Pokémon Actif avec l’un de ses Pokémon de Banc.",
		en: "Your opponent switches their Active Pokémon with 1 of their Benched Pokémon.",
		es: "Tu rival cambia su Pokémon Activo por 1 de sus Pokémon en Banca.",
		it: "Il tuo avversario scambia il suo Pokémon attivo con uno dei suoi Pokémon in panchina.",
		pt: "Seu oponente troca o próprio Pokémon Ativo por 1 dos Pokémon no Banco dele(a).",
		de: "Dein Gegner tauscht sein Aktives Pokémon gegen 1 Pokémon auf seiner Bank aus. Du kannst während deines Zuges (bevor du angreifst) beliebig viele Itemkarten spielen."
	},

	trainerType: "Item",

	variants: [
		{
			type: "normal",
			languages: ["en"],
			thirdParty: { tcgplayer: 127002 }
		},
		{
			type: "reverse",
			languages: ["en"],
			thirdParty: { tcgplayer: 127002 }
		}
	],

	thirdParty: {
		cardmarket: 295443,
		tcgplayer: 127002
	}
}

export default card
