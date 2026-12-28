import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "ヒガナの決意" },
	illustrator: "Taira Akitsu",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、自分の手札を2枚トラッシュしなければ使えない。\n相手の場のポケモンの数ぶん、自分の山札を引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681854,
				tcgplayer: 594006,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export default card
