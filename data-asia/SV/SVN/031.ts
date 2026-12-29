import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "暗号マニアの解読" },
	illustrator: "Taira Akitsu",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札から好きなカードを2枚選ぶ。残りの山札を切り、選んだカードを好きな順番に入れ替えて、山札の上にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807573,
				tcgplayer: 632817,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
