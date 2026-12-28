import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ローラースケーター" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札を1枚トラッシュする。その後、山札を2枚引く。トラッシュしたカードがエネルギーなら、さらに2枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482314,
				tcgplayer: 595031,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
