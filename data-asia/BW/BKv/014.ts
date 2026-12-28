import { Card } from "../../../interfaces"
import Set from "../BKv"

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
				tcgplayer: 641893,
				cardmarket: 569815,
			},
		},
	],
	rarity: "None",
}

export default card
