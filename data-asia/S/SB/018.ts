import { Card } from "../../../interfaces"
import Set from "../SB"

const card: Card = {
	set: Set,
	name: { ja: "エリカのおもてなし" },
	illustrator: "Sanosuke Sakuma",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、自分の手札がこのカードをふくめて6枚以上なら使えない。\n相手の場のポケモンの数ぶん、自分の山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 524930,
				tcgplayer: 596104,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
