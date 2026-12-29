import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "びっくりメガホン" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手の場のポケモンについている「ポケモンのどうぐ」をすべてトラッシュする。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564377,
				tcgplayer: 603409,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564377 },
		},
	],
	rarity: "Uncommon",
}

export default card
