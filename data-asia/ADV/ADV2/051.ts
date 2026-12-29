import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "マユミのネットサーチ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784425,
				tcgplayer: 613551,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784425 },
		},
	],
	rarity: "Uncommon",
}

export default card
