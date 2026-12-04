import { Card } from '../../../interfaces'
import Set from '../Legendary Treasures'

const card: Card = {
	name: {
		de: "Kamilla",
		en: "Elesa",
	},

	illustrator: "Yusuke Ohmura",
	rarity: "Common",
	category: "Trainer",
	set: Set,
	trainerType: "Supporter",

	effect: {
		en: "Search your deck for 3 Pokémon Tool cards, reveal them, and put them into your hand. Shuffle your deck afterward. You may play only 1 Supporter card during your turn (before your attack).",
	},

	variants: [
		{
			type: "holo",
			languages: ["en"],
			thirdParty: { cardmarket: 281130, tcgplayer: 85174 }
		},
		{
			type: "normal",
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			thirdParty: { cardmarket: 281130 }
		}
	],
}

export default card
