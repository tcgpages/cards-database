import { Card } from "../../../interfaces"
import Set from "../BKt"

const card: Card = {
	set: Set,
	name: { ja: "ベル" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札が6枚になるように、山札を引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 641890,
				cardmarket: 569829,
			},
		},
	],
	rarity: "None",
}

export default card
