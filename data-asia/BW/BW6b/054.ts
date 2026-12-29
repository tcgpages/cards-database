import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "じてんしゃ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の手札が4枚になるように、山札を引く。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 568502 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 568502 },
		},
	],
	rarity: "Uncommon",
}

export default card
