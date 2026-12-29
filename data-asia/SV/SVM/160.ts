import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ナンジャモ" },
	illustrator: "Sanosuke Sakuma",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ自分の手札をすべてウラにして切り、山札の下にもどす。その後、それぞれ自分のサイドの残り枚数ぶん、山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801403,
				tcgplayer: 630314,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
