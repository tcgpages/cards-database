import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "ワープエネルギー" },
	illustrator: "Shin-ichi Yoshikawa",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613896,
				cardmarket: 570944,
			},
		},
	],
	rarity: "Promo",
}

export default card
