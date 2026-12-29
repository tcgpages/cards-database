import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "チェレン" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568761,
				tcgplayer: 601588,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 568761 },
		},
	],
	rarity: "Ultra Rare",
}

export default card
