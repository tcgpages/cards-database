import { Card } from "../../../interfaces"
import Set from "../BKc"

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
				tcgplayer: 605002,
				cardmarket: 569843,
			},
		},
	],
	rarity: "None",
}

export default card
