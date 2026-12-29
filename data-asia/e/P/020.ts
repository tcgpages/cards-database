import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンセンター オーサカ" },
	illustrator: "K Hoshiba",
	category: "Trainer",
	trainerType: "Item",

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613725,
				cardmarket: 571206,
			},
		},
	],
	rarity: "Promo",
}

export default card
