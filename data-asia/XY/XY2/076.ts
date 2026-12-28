import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "プロテクトキューブ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンは、そのポケモン自身が使うワザのダメージを受けない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564379,
				tcgplayer: 603391,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564379 },
		},
	],
	rarity: "Uncommon",
}

export default card
