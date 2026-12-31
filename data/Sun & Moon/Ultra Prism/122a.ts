import { Card } from "../../../interfaces"
import Set from "../Ultra Prism"

const card: Card = {
	name: { en: "Escape Board" },
	illustrator: "Toyste Beach",
	rarity: "Uncommon",
	category: "Trainer",
	set: Set,

	trainerType: "Tool",
	effect: { en: "The Retreat Cost of the Pokémon this card is attached to is Colorless less, and it can retreat even if it's Asleep or Paralyzed." },

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			stamp: ["poke-ball-league"],
			languages: ["en"]
		},
		{
			type: "reverse",
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru", "ja", "ko", "zh-tw", "id", "th", "zh-cn"]
		}
	],
	thirdParty: { tcgplayer: 205949 }
}

export default card
