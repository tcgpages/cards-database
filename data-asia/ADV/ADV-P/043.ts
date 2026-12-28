import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "オレンのみ" },
	illustrator: "Kazuo Yazawa",
	category: "Trainer",
	trainerType: "Tool",

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613630,
				cardmarket: 571030,
			},
		},
	],
	rarity: "Promo",
}

export default card
