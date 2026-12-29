import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "サイクロンエネルギー" },
	illustrator: "Shin-ichi Yoshikawa",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613897,
				cardmarket: 570942,
			},
		},
	],
	rarity: "Promo",
}

export default card
