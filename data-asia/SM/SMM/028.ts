import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "リーリエ" },
	illustrator: "Sanosuke Sakuma",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札が6枚になるように、山札を引く。最初の自分の番に使ったなら、8枚になるように引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564691,
				tcgplayer: 596359,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
