import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ペンキローラー" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "場に出ているスタジアムをトラッシュする。その後、自分の山札を1枚引く。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563582,
				tcgplayer: 603955,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563582 },
		},
	],
	rarity: "Uncommon",
}

export default card
