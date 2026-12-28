import { Card } from "../../../interfaces"
import Set from "../Journey Together"

const card: Card = {
	dexId: [831],
	set: Set,

	name: {
		en: "Hop's Wooloo",
		fr: "Moumouton de Nabil",
		es: "Wooloo de Paul",
		de: "Hops Wolly",
		it: "Wooloo di Hop",
		pt: "Wooloo do Lupo",
		'es-mx': "Wooloo de Paul"
	},

	rarity: "Common",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [{
		cost: ["Colorless", "Colorless", "Colorless"],

		name: {
			en: "Smash Kick",
			fr: "Coud'Pattes",
			es: "Patada Destrucción",
			de: "Schmetterkick",
			it: "Calcio Esplosivo",
			pt: "Chute Poderoso",
			'es-mx': "Patada Devastadora"
		},

		damage: 50
	}],

	weaknesses: [
		{
			type: "Fighting",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "I",
	illustrator: "Tomomi Ozaki",

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 817287,
				tcgplayer: 623562
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 817287,
				tcgplayer: 623562
			}
		},
		{
			type: "holo",
			foil: "cosmos",
			languages: ["en"],
			thirdParty: { cardmarket: 819346, tcgplayer: 628292 }
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				cardmarket: 819346,
			}
		},
	],
}

export default card
