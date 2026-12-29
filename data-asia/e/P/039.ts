import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "クリスタルエネルギー" },
	illustrator: "Kai Ishikawa",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613704,
				cardmarket: 571229,
			},
		},
	],
	rarity: "Promo",
}

export default card
