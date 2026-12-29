import { Card } from "../../../interfaces"
import Set from "../CLL"

const card: Card = {
	set: Set,
	name: { ja: "スーパーポケモン回収" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744609,
				tcgplayer: 591926,
			},
		},
	],
	rarity: "None",
}

export default card
