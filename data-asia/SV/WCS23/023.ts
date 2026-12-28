import { Card } from "../../../interfaces"
import Set from "../WCS23"

const card: Card = {
	set: Set,
	name: { ja: "キハダ" },
	illustrator: "yuu",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札を1枚選び、山札の下にもどす。その後、自分の手札が5枚になるように、山札を引く。（自分の手札がこのカード1枚だけなら、このカードは使えない。）" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 723892,
				tcgplayer: 593347,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
