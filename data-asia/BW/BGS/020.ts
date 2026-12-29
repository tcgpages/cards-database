import { Card } from "../../../interfaces"
import Set from "../BGS"

const card: Card = {
	set: Set,
	name: { ja: "ベル" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札が6枚になるように、山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604919,
				cardmarket: 569343,
			},
		},
	],
	rarity: "None",
}

export default card
