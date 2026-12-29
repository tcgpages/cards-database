import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "炎のトーチ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の手札から炎エネルギーを1枚選び、トラッシュする。その後、自分の山札を2枚引く。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564378,
				tcgplayer: 603348,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564378 },
		},
	],
	rarity: "Uncommon",
}

export default card
