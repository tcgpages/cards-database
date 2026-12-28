import { Card } from "../../../interfaces"
import Set from "../SMN"

const card: Card = {
	set: Set,
	name: { ja: "カウンターゲイン" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "自分のサイドの残り枚数が、相手より多いなら、このカードをつけているポケモンが使うワザに必要なエネルギーは、無エネルギー1個ぶん少なくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564760,
				tcgplayer: 596555,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
