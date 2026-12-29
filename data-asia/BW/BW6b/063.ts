import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ベル" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札が6枚になるように、山札を引く。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568523,
				tcgplayer: 601652,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 568523 },
		},
	],
	rarity: "Ultra Rare",
}

export default card
