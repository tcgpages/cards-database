import { Card } from "../../../interfaces"
import Set from "../MEP Black Star Promos"

const card: Card = {
	set: Set,
	cameoDexIds: [479],

	name: {
		en: "Rowlet",
		fr: "Brindibou",
		de: "Bauz",
		it: "Rowlet",
		es: "Rowlet",
		pt: "Rowlet",
		'es-mx': "Rowlet"
	},

	illustrator: "Saboteri",
	rarity: "Promo",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Basic",
	dexId: [722],

	attacks: [{
		cost: ["Colorless", "Colorless"],

		name: {
			en: "Tackle",
			fr: "Charge",
			de: "Tackle",
			it: "Azione",
			es: "Placaje",
			pt: "Investida",
			'es-mx': "Tacleada"
		},

		damage: 20
	}],

	retreat: 1,
	regulationMark: "J",

	weaknesses: [{
		type: "Fire",
		value: "x2"
	}],

	variants: [
		{
			type: "holo",
			languages: ["en"],
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 875192,
				tcgplayer: 684467
			}
		},
		{
			type: "holo",
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru", "ja", "ko", "zh-tw", "id", "th", "zh-cn"],
			thirdParty: {
				cardmarket: 875192,
				tcgplayer: 684467
			}
		},
	],
}

export default card
