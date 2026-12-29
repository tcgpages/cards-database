import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "ブーストエネルギー" },
	illustrator: "Shin-ichi Yoshikawa",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613898,
				cardmarket: 570943,
			},
		},
	],
	rarity: "Promo",
}

export default card
