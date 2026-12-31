import { Card } from "../../../interfaces"
import Set from "../MEP Black Star Promos"

const card: Card = {
	set: Set,
	cameoDexIds: [446, 453],

	name: {
		en: "Piplup",
		fr: "Tiplouf",
		de: "Plinfa",
		it: "Piplup",
		es: "Piplup",
		pt: "Piplup",
		'es-mx': "Piplup"
	},

	illustrator: "Saboteri",
	rarity: "Promo",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Basic",
	dexId: [393],

	attacks: [{
		cost: ["Water"],

		name: {
			en: "Peck",
			fr: "Picpic",
			de: "Pikser",
			it: "Beccata",
			es: "Picotazo",
			pt: "Bicada",
			'es-mx': "Picotazo"
		},

		damage: 20
	}],

	retreat: 1,
	regulationMark: "J",

	weaknesses: [{
		type: "Lightning",
		value: "x2"
	}],

	variants: [
		{
			type: "holo",
			languages: ["en"],
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 875191,
				tcgplayer: 684466
			}
		},
		{
			type: "holo",
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru", "ja", "ko", "zh-tw", "id", "th", "zh-cn"],
			thirdParty: {
				cardmarket: 875191,
				tcgplayer: 684466
			}
		},
	],
}

export default card
