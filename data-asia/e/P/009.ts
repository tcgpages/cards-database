import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "マサキ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札からカードを2枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613698,
				cardmarket: 571190,
			},
		},
	],
	rarity: "Promo",
}

export default card
