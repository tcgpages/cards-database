import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "チェレン" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569987,
				tcgplayer: 600848,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569987,
				tcgplayer: 600848,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
