import { Card } from "../../../interfaces"
import Set from "../BKc"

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
			thirdParty: {
				tcgplayer: 605000,
				cardmarket: 569841,
			},
		},
	],
	rarity: "None",
}

export default card
