import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHM"

const card: Card = {
	set: localSets.ja,
	name: { ja: "ナンジャモ" },
	illustrator: "Sanosuke Sakuma",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ自分の手札をすべてウラにして切り、山札の下にもどす。その後、それぞれ自分のサイドの残り枚数ぶん、山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752359,
				tcgplayer: 588787,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
